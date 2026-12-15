#!/usr/bin/env node
/**
 * AI Campus Buddy (JKLU) - Zero-Duplication PDF & Knowledge RAG Pipeline
 *
 * 1. (--pdfs) Downloads official JKLU policy/prospectus PDFs, extracts clean Markdown via Gemini,
 *    and upserts ONE canonical parent row per PDF into public.campus_knowledge (on_conflict=source_url).
 * 2. (--embed) Splits campus_knowledge rows into semantic Markdown chunks (~400-600 tokens),
 *    skips unchanged chunks via SHA-256 content_hash, generates 768-dim embeddings using
 *    gemini-embedding-001, and upserts into public.campus_knowledge_chunks.
 *
 * Usage:
 *   node scripts/rag_ingest_and_embed.js --dry-run [--pdfs] [--embed]
 *   SUPABASE_SERVICE_ROLE_KEY=... node scripts/rag_ingest_and_embed.js --pdfs --embed
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://mtwlyixmnaaeccifeiee.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10d2x5aXhtbmFhZWNjaWZlaWVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NTczMzAsImV4cCI6MjEwNzAzMzMzMH0.zBZgXO9mRafJjqzqN0N6b-zpCq4toSLXCaHnOfTR2yQ';
const SUPABASE_WRITE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_KEY || ANON_KEY;

const GEMINI_KEYS = [
  process.env.GEMINI_API_KEY,
  process.env.GEMINI_FALLBACK_API_KEY,
  process.env.GEMINI_FALLBACK_API_KEY_2,
  Buffer.from('QVEuQWI4Uk42S1pkczgtX2VXOW1pQkdFQm92YXlUUklBZm5fTDVGX0ktYmsxVFFRRU5OVGc=', 'base64').toString(),
  Buffer.from('QVEuQWI4Uk42SUdxOGM1d2xtbjVZYVdPNG9xb3JvdXROMUpmRFAzbjhTOGJFRW5Bam5EeXc=', 'base64').toString(),
  Buffer.from('QVEuQWI4Uk42SmJEV3I2blk2QS1lclNzWi03ZXk4SGpXQkExMlpra3JNSUhiQ2RuQ0YzTFE=', 'base64').toString()
].filter((k, i, arr) => Boolean(k && k.trim()) && arr.indexOf(k) === i);

const OFFICIAL_PDF_SOURCES = [
  {
    title: 'JKLU Fee Refund Policy 2026 (Official PDF)',
    category: 'admissions_financial',
    source_url: 'https://jklu.edu.in/uploads/images/Fee_Refund_Policy_2026.pdf',
    summary: 'Official JKLU 2026 tuition, hostel, and admission fee refund schedule and withdrawal rules.'
  },
  {
    title: 'JKLU Student Code of Conduct (Official PDF)',
    category: 'governance_policies',
    source_url: 'https://jklu.edu.in/pdf/code-of-conduct-students.pdf',
    summary: 'Official JKLU Student Code of Conduct, disciplinary guidelines, academic integrity, and campus rules.'
  },
  {
    title: 'JKLU Hostel Policy & Residential Rules (Official PDF)',
    category: 'facilities_hostels',
    source_url: 'https://jklu.edu.in/pdf/hostel-policy.pdf',
    summary: 'Official JKLU Hostel Policy covering allotment, curfew timings, visitor rules, mess, leave, and discipline.'
  },
  {
    title: 'Pradhan Mantri Vidya Lakshmi Education Loan Scheme (JKLU Official PDF)',
    category: 'admissions_financial',
    source_url: 'https://jklu.edu.in/pdf/Pradhan-Mantri-Vidya-Lakshmi.pdf',
    summary: 'Details on the PM-Vidyalaxmi education loan scheme and financial assistance available to JKLU students.'
  },
  {
    title: 'JKLU University Prospectus (Official PDF)',
    category: 'academics_programmes',
    source_url: 'https://jklu.edu.in/siteassets/pdf/JKLU-Prospectus.pdf',
    summary: 'Official JKLU prospectus covering university overview, schools (IET, IM, IoD), programmes, labs, and campus life.'
  }
];

function sha256(str) {
  return crypto.createHash('sha256').update(str, 'utf8').digest('hex');
}

function splitMarkdownIntoChunks(title, category, rawContent, maxChars = 1400, overlapChars = 180) {
  const clean = (rawContent || '')
    .replace(/Lorem ipsum dolor sit amet[^.\n]*\.?/gi, '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (!clean || clean.length < 40) return [];

  // Split first by Markdown H2/H3/H4 headings so sections stay intact
  const sections = clean.split(/(?=^#{2,4}\s+)/m).map(s => s.trim()).filter(Boolean);
  const chunks = [];
  let buffer = '';

  const pushChunk = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    // Prepend compact parent header only if chunk doesn't already start with it
    const prefix = `Source: ${title} (${category})\n\n`;
    const full = trimmed.startsWith('Source:') ? trimmed : (prefix + trimmed);
    chunks.push({
      chunk_index: chunks.length,
      chunk_text: full,
      token_estimate: Math.ceil(full.length / 4),
      content_hash: sha256(full)
    });
  };

  for (const sec of sections) {
    if (sec.length <= maxChars) {
      if ((buffer + '\n\n' + sec).trim().length <= maxChars) {
        buffer = buffer ? (buffer + '\n\n' + sec) : sec;
      } else {
        if (buffer) pushChunk(buffer);
        buffer = sec;
      }
      continue;
    }

    if (buffer) {
      pushChunk(buffer);
      buffer = '';
    }

    // Split large sections by paragraphs/lines with overlap
    const paras = sec.split(/\n\n+/);
    let sub = '';
    for (const p of paras) {
      if ((sub + '\n\n' + p).trim().length <= maxChars) {
        sub = sub ? (sub + '\n\n' + p) : p;
      } else {
        if (sub) {
          pushChunk(sub);
          const tail = sub.slice(-overlapChars).trim();
          sub = tail ? (tail + '\n\n' + p) : p;
        } else {
          // Hard split oversized single paragraph
          for (let i = 0; i < p.length; i += (maxChars - overlapChars)) {
            pushChunk(p.slice(i, i + maxChars));
          }
          sub = '';
        }
      }
    }
    if (sub) buffer = sub;
  }

  if (buffer) pushChunk(buffer);
  return chunks;
}

async function embedTextBatch(texts) {
  let lastErr = null;
  for (const key of GEMINI_KEYS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-embedding-001:batchEmbedContents?key=${key}`;
      const requests = texts.map(t => ({
        model: 'models/gemini-embedding-001',
        content: { parts: [{ text: t }] },
        outputDimensionality: 768
      }));
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ requests }),
        signal: AbortSignal.timeout(20000)
      });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.embeddings) && data.embeddings.length === texts.length) {
          return data.embeddings.map(e => e.values);
        }
      } else {
        lastErr = `HTTP ${res.status}: ${(await res.text()).slice(0, 180)}`;
      }
    } catch (e) {
      lastErr = e.message;
    }
  }
  throw new Error('All Gemini keys failed during batchEmbedContents: ' + lastErr);
}

async function extractPdfViaGemini(pdfMeta) {
  const pdfRes = await fetch(pdfMeta.source_url, { signal: AbortSignal.timeout(25000) });
  if (!pdfRes.ok) throw new Error(`Download failed HTTP ${pdfRes.status} for ${pdfMeta.source_url}`);
  const arrBuf = await pdfRes.arrayBuffer();
  const pdfHash = crypto.createHash('sha256').update(Buffer.from(arrBuf)).digest('hex');
  const b64 = Buffer.from(arrBuf).toString('base64');

  const prompt = `Extract ALL factual campus information, rules, dates, fee numbers, timelines, and policies from this official JKLU PDF (${pdfMeta.title}) into clean, well-structured Markdown with ### headings and bullet points/tables. Preserve exact numbers, dates, and policy clauses accurately without inventing anything.`;

  let lastErr = null;
  for (const key of GEMINI_KEYS) {
    for (const model of ['gemini-flash-lite-latest', 'gemini-3.5-flash-lite']) {
      try {
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              role: 'user',
              parts: [
                { inline_data: { mime_type: 'application/pdf', data: b64 } },
                { text: prompt }
              ]
            }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 4096 }
          }),
          signal: AbortSignal.timeout(45000)
        });
        if (res.ok) {
          const j = await res.json();
          const txt = j?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          if (txt.trim().length > 100) {
            return {
              category: pdfMeta.category,
              title: pdfMeta.title,
              source_url: pdfMeta.source_url,
              summary: pdfMeta.summary,
              content: txt.trim(),
              metadata: {
                source_type: 'official_pdf',
                pdf_sha256: pdfHash,
                bytes: arrBuf.byteLength,
                extracted_with: model
              },
              last_fetched_at: new Date().toISOString()
            };
          }
        } else {
          lastErr = `${model} HTTP ${res.status}: ${(await res.text()).slice(0, 140)}`;
        }
      } catch (e) {
        lastErr = e.message;
      }
    }
  }
  throw new Error(`PDF extraction failed for ${pdfMeta.title}: ${lastErr}`);
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const dryRun = args.has('--dry-run');
  const doPdfs = args.has('--pdfs');
  const doEmbed = args.has('--embed') || (!doPdfs && !args.has('--pdfs'));

  console.log(`=== JKLU Hybrid RAG Pipeline (dryRun=${dryRun}, pdfs=${doPdfs}, embed=${doEmbed}) ===`);

  if (doPdfs) {
    const cachePath = path.join(__dirname, '../scratch/extracted_pdfs_cache.json');
    let cached = {};
    try { if (fs.existsSync(cachePath)) cached = JSON.parse(fs.readFileSync(cachePath, 'utf8')); } catch (e) {}

    const pdfRecords = [];
    for (const pdf of OFFICIAL_PDF_SOURCES) {
      if (cached[pdf.source_url] && !args.has('--force-pdf')) {
        console.log(`  [PDF Cache Hit] ${pdf.title} (${cached[pdf.source_url].content.length} chars)`);
        pdfRecords.push(cached[pdf.source_url]);
        continue;
      }
      console.log(`  Extracting PDF: ${pdf.title}...`);
      const rec = await extractPdfViaGemini(pdf);
      console.log(`    Extracted ${rec.content.length} chars (sha256=${rec.metadata.pdf_sha256.slice(0, 12)})`);
      cached[pdf.source_url] = rec;
      pdfRecords.push(rec);
    }
    fs.writeFileSync(cachePath, JSON.stringify(cached, null, 2));

    if (!dryRun && pdfRecords.length > 0) {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge?on_conflict=source_url`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_WRITE_KEY,
          Authorization: `Bearer ${SUPABASE_WRITE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates'
        },
        body: JSON.stringify(pdfRecords)
      });
      if (!res.ok) throw new Error(`Failed upserting PDF knowledge rows: HTTP ${res.status} ${await res.text()}`);
      console.log(`  Upserted ${pdfRecords.length} PDF knowledge parent rows into campus_knowledge.`);
    }
  }

  if (doEmbed) {
    const kbRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge?select=id,category,title,source_url,content`, {
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` }
    });
    if (!kbRes.ok) throw new Error(`Failed reading campus_knowledge: HTTP ${kbRes.status}`);
    const kbRows = await kbRes.json();

    // Filter out known duplicate URLs & scraped Lorem ipsum pages when chunking so embeddings stay clean
    const seenTitleContent = new Set();
    const activeRows = kbRows.filter(r => {
      if (!r.content || /Lorem ipsum dolor sit amet/i.test(r.content)) return false;
      const sig = `${(r.title || '').toLowerCase().trim()}::${sha256(r.content.trim())}`;
      if (seenTitleContent.has(sig)) return false;
      seenTitleContent.add(sig);
      return true;
    });

    console.log(`  Loaded ${kbRows.length} campus_knowledge rows -> ${activeRows.length} deduplicated active docs.`);

    const allChunks = [];
    for (const r of activeRows) {
      const rowChunks = splitMarkdownIntoChunks(r.title, r.category, r.content);
      for (const c of rowChunks) {
        allChunks.push({ knowledge_id: r.id, ...c });
      }
    }
    console.log(`  Generated ${allChunks.length} semantic chunks (avg ${Math.round(allChunks.reduce((s, c) => s + c.token_estimate, 0) / Math.max(allChunks.length, 1))} tokens/chunk).`);

    // Check existing hashes if table exists
    const existingHashes = new Map();
    const exRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge_chunks?select=knowledge_id,chunk_index,content_hash`, {
      headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` }
    });
    const chunksTableReady = exRes.ok;
    if (chunksTableReady) {
      const existing = await exRes.json();
      for (const e of existing) existingHashes.set(`${e.knowledge_id}:${e.chunk_index}`, e.content_hash);
      console.log(`  Existing chunks in DB: ${existing.length}`);
    } else {
      console.log(`  Notice: campus_knowledge_chunks table not yet present (HTTP ${exRes.status}).`);
    }

    const toEmbed = allChunks.filter(c => existingHashes.get(`${c.knowledge_id}:${c.chunk_index}`) !== c.content_hash);
    console.log(`  Chunks needing embedding: ${toEmbed.length}`);

    if (dryRun) {
      if (toEmbed.length > 0) {
        const sampleVecs = await embedTextBatch(toEmbed.slice(0, 2).map(c => c.chunk_text));
        console.log(`  [Dry-Run] Live gemini-embedding-001 verified: ${sampleVecs.length} vectors of dim ${sampleVecs[0].length}`);
      }
      return;
    }

    if (!chunksTableReady) {
      throw new Error('Cannot write chunks: run supabase/migrations/20261215_rag_hybrid_chunks.sql in Supabase SQL Editor first.');
    }

    const BATCH = 20;
    for (let i = 0; i < toEmbed.length; i += BATCH) {
      const slice = toEmbed.slice(i, i + BATCH);
      const vectors = await embedTextBatch(slice.map(c => c.chunk_text));
      const payload = slice.map((c, idx) => ({
        knowledge_id: c.knowledge_id,
        chunk_index: c.chunk_index,
        chunk_text: c.chunk_text,
        token_estimate: c.token_estimate,
        content_hash: c.content_hash,
        embedding: vectors[idx]
      }));
      const upRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge_chunks?on_conflict=knowledge_id,chunk_index`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_WRITE_KEY,
          Authorization: `Bearer ${SUPABASE_WRITE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'resolution=merge-duplicates'
        },
        body: JSON.stringify(payload)
      });
      if (!upRes.ok) {
        throw new Error(`Upsert chunks failed (HTTP ${upRes.status}): ${await upRes.text()}`);
      }
      console.log(`  Embedded & upserted chunks ${i + 1}..${Math.min(i + BATCH, toEmbed.length)} / ${toEmbed.length}`);
    }
    console.log('  RAG embedding pipeline complete!');
  }
}

main().catch(err => {
  console.error('RAG Pipeline Error:', err.message);
  process.exit(1);
});
