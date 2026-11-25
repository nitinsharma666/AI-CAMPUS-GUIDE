const fs = require('fs');
const path = require('path');

const SUPABASE_URL = 'https://mtwlyixmnaaeccifeiee.supabase.co';
const ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im10d2x5aXhtbmFhZWNjaWZlaWVlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE0NTczMzAsImV4cCI6MjEwNzAzMzMzMH0.zBZgXO9mRafJjqzqN0N6b-zpCq4toSLXCaHnOfTR2yQ';

async function updateLocalRepositories() {
  console.log('Fetching all records from Supabase to write local sync files...');

  // Fetch all campus_knowledge
  const kbRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_knowledge?select=*&order=category.asc`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` }
  });
  const allKnowledge = await kbRes.json();
  console.log(`Fetched ${allKnowledge.length} total knowledge items from Supabase.`);

  const kbFileContent = `/**
 * JK Lakshmipat University (JKLU) Master Knowledge Base
 * Extracted & Verified from Official JKLU Website (https://jklu.edu.in/)
 * Total verified pages: ${allKnowledge.length}
 */

const officialKnowledgeItems = ${JSON.stringify(allKnowledge, null, 2)};

module.exports = { officialKnowledgeItems };
`;
  fs.writeFileSync(path.join(__dirname, 'campus_knowledge_data.js'), kbFileContent);
  console.log('Updated scripts/campus_knowledge_data.js');

  // Fetch all campus_images
  const imgRes = await fetch(`${SUPABASE_URL}/rest/v1/campus_images?select=*&order=category.asc`, {
    headers: { apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` }
  });
  const allImages = await imgRes.json();
  console.log(`Fetched ${allImages.length} total verified images from Supabase.`);

  const imgFileContent = `/**
 * JK Lakshmipat University (JKLU) Verified Visual Library
 * Extracted & Verified from Official JKLU Website (https://jklu.edu.in/)
 * Total verified photographs: ${allImages.length}
 */

const VERIFIED_IMAGES = ${JSON.stringify(allImages, null, 2)};

module.exports = { VERIFIED_IMAGES };
`;
  fs.writeFileSync(path.join(__dirname, 'verified_images_data.js'), imgFileContent);
  console.log('Updated scripts/verified_images_data.js');

  console.log('\nAll local repository data files updated and synchronized!');
}

updateLocalRepositories().catch(console.error);
