const { VERIFIED_IMAGES } = require('./verified_images_data');

const SUPABASE_URL = 'https://mtwlyixmnaaeccifeiee.supabase.co';
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
if (!SERVICE_KEY) {
  console.error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable. Export it before running this script.');
  process.exit(1);
}

async function upload() {
  console.log(`Upserting ${VERIFIED_IMAGES.length} images to Supabase...`);
  
  const res = await fetch(`${SUPABASE_URL}/rest/v1/campus_images`, {
    method: 'POST',
    headers: {
      'apikey': SERVICE_KEY,
      'Authorization': `Bearer ${SERVICE_KEY}`,
      'Content-Type': 'application/json',
      'Prefer': 'resolution=merge-duplicates'
    },
    body: JSON.stringify(VERIFIED_IMAGES)
  });

  console.log('Status:', res.status);
  const text = await res.text();
  console.log('Response:', text || '(empty 201 Created)');

  // Verify by querying search_campus_images RPC
  const testQueries = [
    'sabrang fest photos',
    'campus building photos',
    'sports ground photos',
    'library photos',
    'laboratories photos',
    'hostel photos',
    'parichay freshers'
  ];

  console.log('\n--- VERIFYING SEARCH_CAMPUS_IMAGES RPC ---');
  for (const q of testQueries) {
    const searchRes = await fetch(`${SUPABASE_URL}/rest/v1/rpc/search_campus_images`, {
      method: 'POST',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ query_text: q, match_limit: 8 })
    });
    const results = await searchRes.json();
    console.log(`\nQuery: "${q}" -> returned ${results.length} results:`);
    results.forEach(r => console.log(`  - [${r.id}] ${r.title} (Score: ${r.relevance_score})`));
  }
}

upload().catch(console.error);
