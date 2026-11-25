const { officialKnowledgeItems } = require('./campus_knowledge_data');

function escapeSql(str) {
  if (str === null || str === undefined) return 'NULL';
  return "'" + str.replace(/'/g, "''") + "'";
}

function generateUpsertSql() {
  const statements = [];
  for (const item of officialKnowledgeItems) {
    const category = escapeSql(item.category);
    const title = escapeSql(item.title);
    const sourceUrl = escapeSql(item.source_url);
    const content = escapeSql(item.content.trim());
    const summary = escapeSql(item.summary);
    const metadata = escapeSql(JSON.stringify(item.metadata));

    statements.push(`
INSERT INTO public.campus_knowledge (category, title, source_url, content, summary, metadata, last_fetched_at)
VALUES (${category}, ${title}, ${sourceUrl}, ${content}, ${summary}, ${metadata}::jsonb, now())
ON CONFLICT (source_url) DO UPDATE SET
  category = EXCLUDED.category,
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  summary = EXCLUDED.summary,
  metadata = EXCLUDED.metadata,
  last_fetched_at = now();
`);
  }
  return statements.join('\n');
}

const sql = generateUpsertSql();
console.log(`Generated SQL for ${officialKnowledgeItems.length} records. Total SQL length: ${sql.length}`);

const fs = require('fs');
const path = require('path');
fs.writeFileSync(path.join(__dirname, 'upsert_knowledge.sql'), sql);
