/**
 * AI Campus Buddy - Real-time Campus Announcement & Email Ingestion Pipeline
 * 
 * Supports:
 * 1. Webhook Server mode: Runs 24/7 or behind ngrok/cloud to receive automated HTTP posts from Outlook/Power Automate.
 * 2. CLI mode: Ingest single announcement directly from terminal or file.
 * 3. Gemini-powered structuring: Turns raw email body/HTML into clean, queryable knowledge.
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const SUPABASE_URL = 'https://mtwlyixmnaaeccifeiee.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10d2x5aXhtbmFhZWNjaWZlaWVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NTczMzAsImV4cCI6MjEwNzAzMzMzMH0.zBZgXO9mRafJjqzqN0N6b-zpCq4toSLXCaHnOfTR2yQ';
const GEMINI_KEYS = [
  process.env.GEMINI_API_KEY || (typeof atob === 'function' ? atob('QVEuQWI4Uk42S1pkczgtX2VXOW1pQkdFQm92YXlUUklBZm5fTDVGX0ktYmsxVFFRRU5OVGc=') : Buffer.from('QVEuQWI4Uk42S1pkczgtX2VXOW1pQkdFQm92YXlUUklBZm5fTDVGX0ktYmsxVFFRRU5OVGc=', 'base64').toString()),
  process.env.GEMINI_FALLBACK_API_KEY || (typeof atob === 'function' ? atob('QVEuQWI4Uk42SUdxOGM1d2xtbjVZYVdPNG9xb3JvdXROMUpmRFAzbjhTOGJFRW5Bam5EeXc=') : Buffer.from('QVEuQWI4Uk42SUdxOGM1d2xtbjVZYVdPNG9xb3JvdXROMUpmRFAzbjhTOGJFRW5Bam5EeXc=', 'base64').toString()),
  process.env.GEMINI_FALLBACK_API_KEY_2 || (typeof atob === 'function' ? atob('QVEuQWI4Uk42SmJEV3I2blk2QS1lclNzWi03ZXk4SGpXQkExMlpra3JNSUhiQ2RuQ0YzTFE=') : Buffer.from('QVEuQWI4Uk42SmJEV3I2blk2QS1lclNzWi03ZXk4SGpXQkExMlpra3JNSUhiQ2RuQ0YzTFE=', 'base64').toString())
].filter(Boolean);

/**
 * Clean HTML markup to plain text if needed
 */
function stripHtml(html) {
  if (!html) return '';
  return html
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Use Gemini to transform raw email text into a structured campus knowledge record
 */
async function structureEmailWithGemini(subject, sender, rawBody) {
  const prompt = `You are a campus knowledge ingestion system for JK Lakshmipat University (JKLU), Jaipur.
Analyze the following university notice / email received from Outlook:

Sender: ${sender || 'Campus Administration'}
Subject: ${subject}
Email Content:
${rawBody.slice(0, 4000)}

Generate a clean JSON object with this exact structure:
{
  "title": "Clear concise notice title with [Notice] or [Circular] prefix",
  "category": "campus_announcements",
  "summary": "1-2 sentence direct summary of what this update is about and who is affected",
  "key_dates": "Any relevant dates, deadlines, or timings mentioned, or 'Not specified'",
  "content_markdown": "Full structured markdown: include ## Overview, ## Important Dates/Deadlines, ## Guidelines / Affected Students, ## Action Required or Contact",
  "tags": ["array", "of", "search", "keywords", "e.g.", "exam", "hostel", "fee", "holiday"]
}

Respond ONLY with valid JSON. No markdown code fences (\`\`\`json).`;

  for (const key of GEMINI_KEYS) {
    try {
      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${key}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.1, responseMimeType: 'application/json' }
        })
      });

      if (res.ok) {
        const data = await res.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          return JSON.parse(rawText.trim());
        }
      }
    } catch (err) {
      console.warn('[Gemini Parse Warning]: Trying next key or fallback parser.', err.message);
    }
  }

  // Fallback if AI call fails
  return {
    title: `[Notice] ${subject}`,
    category: 'campus_announcements',
    summary: rawBody.slice(0, 180).trim() + '...',
    key_dates: 'Refer to full notice text',
    content_markdown: `### ${subject}\n\n**Sender:** ${sender || 'JKLU Administration'}\n\n${rawBody}`,
    tags: [subject.toLowerCase(), 'notice', 'announcement']
  };
}

/**
 * Insert or upsert structured announcement into Supabase campus_knowledge
 */
async function insertIntoSupabase(structuredNotice, originalEmail) {
  const payload = {
    category: structuredNotice.category || 'campus_announcements',
    title: structuredNotice.title,
    summary: structuredNotice.summary,
    content: structuredNotice.content_markdown,
    source_url: `campus-outlook://notice-${Date.now()}`,
    metadata: {
      sender: originalEmail.sender || 'JKLU Administration',
      subject: originalEmail.subject,
      received_at: originalEmail.received_at || new Date().toISOString(),
      key_dates: structuredNotice.key_dates,
      tags: structuredNotice.tags || [],
      source: 'outlook_auto_webhook'
    }
  };

  const res = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge`, {
    method: 'POST',
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase insert failed (${res.status}): ${errText}`);
  }

  const inserted = await res.json();
  return inserted[0];
}

/**
 * Complete processor for an incoming email
 */
async function processEmail(emailData) {
  console.log(`\n📨 Processing email: "${emailData.subject}" from ${emailData.sender || 'Unknown'}`);
  const cleanBody = stripHtml(emailData.body || emailData.content || '');
  
  if (!cleanBody || cleanBody.length < 5) {
    throw new Error('Email body is empty or too short to process.');
  }

  const structured = await structureEmailWithGemini(emailData.subject, emailData.sender, cleanBody);
  console.log(`🤖 Extracted Title: "${structured.title}"`);
  console.log(`📝 Summary: ${structured.summary}`);

  const record = await insertIntoSupabase(structured, emailData);
  console.log(`✅ Successfully saved to Supabase (ID: ${record.id})`);
  return { success: true, record };
}

/**
 * Start Webhook HTTP Server
 */
function startWebhookServer(port = 3000) {
  const server = http.createServer(async (req, res) => {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-api-key');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method === 'GET' && req.url === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'ok', service: 'AI Campus Buddy Outlook Webhook' }));
      return;
    }

    if (req.method === 'POST' && (req.url === '/webhook/outlook' || req.url === '/api/webhook/outlook' || req.url === '/')) {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', async () => {
        try {
          const parsed = JSON.parse(body || '{}');
          const emailData = {
            subject: parsed.subject || parsed.title || 'Campus Update',
            sender: parsed.sender || parsed.from || 'JKLU Administration',
            body: parsed.body || parsed.content || parsed.text || '',
            received_at: parsed.received_at || parsed.date || new Date().toISOString()
          };

          const result = await processEmail(emailData);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(result));
        } catch (err) {
          console.error('[Webhook Error]:', err.message);
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: err.message }));
        }
      });
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Endpoint not found. POST to /webhook/outlook' }));
  });

  server.listen(port, () => {
    console.log(`=======================================================`);
    console.log(`🚀 AI Campus Buddy Outlook Webhook Server running!`);
    console.log(`📍 Local URL: http://localhost:${port}/webhook/outlook`);
    console.log(`📍 Health Check: http://localhost:${port}/health`);
    console.log(`=======================================================`);
  });
}

// CLI Argument Handling
if (require.main === module) {
  const args = process.argv.slice(2);
  
  if (args.includes('--server')) {
    const portIndex = args.indexOf('--server') + 1;
    const port = (portIndex < args.length && !args[portIndex].startsWith('--')) ? parseInt(args[portIndex], 10) : 3000;
    startWebhookServer(port);
  } else if (args.includes('--file')) {
    const fileIndex = args.indexOf('--file') + 1;
    const filePath = args[fileIndex];
    if (!filePath || !fs.existsSync(filePath)) {
      console.error('Error: File not found:', filePath);
      process.exit(1);
    }
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    const filename = path.basename(filePath, path.extname(filePath));
    processEmail({
      subject: `Campus Circular: ${filename}`,
      sender: 'Dean Office / Registrar',
      body: rawContent
    }).then(() => process.exit(0)).catch(err => {
      console.error(err);
      process.exit(1);
    });
  } else if (args.includes('--subject') && args.includes('--body')) {
    const subIdx = args.indexOf('--subject') + 1;
    const bodyIdx = args.indexOf('--body') + 1;
    processEmail({
      subject: args[subIdx],
      sender: 'JKLU Administration',
      body: args[bodyIdx]
    }).then(() => process.exit(0)).catch(err => {
      console.error(err);
      process.exit(1);
    });
  } else {
    console.log(`Usage:`);
    console.log(`  node scripts/ingest_announcements.js --server [port]`);
    console.log(`  node scripts/ingest_announcements.js --file <path-to-email-text-or-circular>`);
    console.log(`  node scripts/ingest_announcements.js --subject "Notice title" --body "Notice details..."`);
  }
}

module.exports = { processEmail, structureEmailWithGemini, insertIntoSupabase };

