const fs = require('fs');
const { VERIFIED_IMAGES } = require('./verified_images_data');

function escapeSql(str) {
  if (str === null || str === undefined) return 'NULL';
  return "'" + String(str).replace(/'/g, "''") + "'";
}

function escapeArray(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return "'{}'::text[]";
  const escapedElements = arr.map(el => '"' + String(el).replace(/"/g, '\\"') + '"');
  return "'{" + escapedElements.join(',') + "}'::text[]";
}

let sql = `
-- Upsert verified authentic campus photos into public.campus_images
INSERT INTO public.campus_images (
  id, title, caption, url, thumbnail_url, fallback_url, source_page, source_label, category, tags, is_verified, is_illustrative
) VALUES\n`;

const rows = VERIFIED_IMAGES.map(img => {
  return `(
    ${escapeSql(img.id)},
    ${escapeSql(img.title)},
    ${escapeSql(img.caption)},
    ${escapeSql(img.url)},
    ${escapeSql(img.thumbnail_url || img.url)},
    ${escapeSql(img.fallback_url || '')},
    ${escapeSql(img.source_page)},
    ${escapeSql(img.source_label)},
    ${escapeSql(img.category)},
    ${escapeArray(img.tags)},
    ${img.is_verified ? 'true' : 'false'},
    ${img.is_illustrative ? 'true' : 'false'}
  )`;
});

sql += rows.join(',\n');
sql += `\nON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  caption = EXCLUDED.caption,
  url = EXCLUDED.url,
  thumbnail_url = EXCLUDED.thumbnail_url,
  fallback_url = EXCLUDED.fallback_url,
  source_page = EXCLUDED.source_page,
  source_label = EXCLUDED.source_label,
  category = EXCLUDED.category,
  tags = EXCLUDED.tags,
  is_verified = EXCLUDED.is_verified,
  is_illustrative = EXCLUDED.is_illustrative;
`;

fs.writeFileSync('scripts/upsert_images.sql', sql);
console.log(`Generated SQL for ${VERIFIED_IMAGES.length} images into scripts/upsert_images.sql`);
