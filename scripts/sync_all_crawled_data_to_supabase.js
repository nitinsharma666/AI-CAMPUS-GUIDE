const fs = require('fs');
const path = require('path');

const SUPABASE_URL = 'https://mtwlyixmnaaeccifeiee.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10d2x5aXhtbmFhZWNjaWZlaWVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NTczMzAsImV4cCI6MjEwNzAzMzMzMH0.zBZgXO9mRafJjqzqN0N6b-zpCq4toSLXCaHnOfTR2yQ';

const newKnowledge = JSON.parse(fs.readFileSync(path.join(__dirname, '../scratch/extracted_knowledge.json'), 'utf8'));
const newImages = JSON.parse(fs.readFileSync(path.join(__dirname, '../scratch/cleaned_high_quality_images.json'), 'utf8'));

async function postBatch(endpoint, items, onConflict) {
  const url = `${SUPABASE_URL}/rest/v1/${endpoint}?on_conflict=${encodeURIComponent(onConflict)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'apikey': ANON_KEY,
      'Authorization': `Bearer ${ANON_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates'
    },
    body: JSON.stringify(items)
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to post to ${endpoint} (${res.status}): ${errText}`);
  }
}

async function runSync() {
  console.log('========================================================================');
  console.log('  SYNCING ALL EXTRACTED JKLU WEBSITE DATA TO SUPABASE CLOUD DATABASE   ');
  console.log('========================================================================\n');

  // 1. Sync Knowledge Base
  console.log(`Starting sync for ${newKnowledge.length} knowledge items...`);
  const KB_BATCH_SIZE = 10;
  for (let i = 0; i < newKnowledge.length; i += KB_BATCH_SIZE) {
    const chunk = newKnowledge.slice(i, i + KB_BATCH_SIZE);
    process.stdout.write(`  Upserting knowledge items ${i + 1} to ${Math.min(i + KB_BATCH_SIZE, newKnowledge.length)}... `);
    try {
      await postBatch('campus_knowledge', chunk, 'source_url');
      console.log('SUCCESS');
    } catch (e) {
      console.log('FAILED:', e.message);
    }
  }

  // 2. Sync Images
  console.log(`\nStarting sync for ${newImages.length} verified campus images...`);
  const IMG_BATCH_SIZE = 30;
  for (let i = 0; i < newImages.length; i += IMG_BATCH_SIZE) {
    const chunk = newImages.slice(i, i + IMG_BATCH_SIZE);
    process.stdout.write(`  Upserting images ${i + 1} to ${Math.min(i + IMG_BATCH_SIZE, newImages.length)}... `);
    try {
      await postBatch('campus_images', chunk, 'id');
      console.log('SUCCESS');
    } catch (e) {
      console.log('FAILED:', e.message);
    }
  }

  console.log('\nSync finished! Verifying live database counts...');

  const countKbRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge?select=count`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}`, Prefer: 'count=exact' }
  });
  console.log('campus_knowledge Total Rows:', countKbRes.headers.get('content-range'));

  const countImgRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_images?select=count`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}`, Prefer: 'count=exact' }
  });
  console.log('campus_images Total Rows:', countImgRes.headers.get('content-range'));
}

runSync().catch(console.error);
