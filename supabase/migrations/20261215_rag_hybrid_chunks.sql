-- ============================================================================
-- AI Campus Buddy (JKLU) - Zero-Duplication Hybrid RAG Schema & RPC Migration
-- Enables pgvector, adds child chunk table referencing campus_knowledge(id),
-- creates HNSW + GIN indexes, and adds match_campus_chunks Hybrid RRF RPC.
-- ============================================================================

-- 1. Enable pgvector extension in extensions schema
CREATE EXTENSION IF NOT EXISTS vector WITH SCHEMA extensions;

-- 2. Clean scraped template placeholder row (real calendar rows remain intact)
DELETE FROM public.campus_knowledge
WHERE source_url = 'https://jklu.edu.in/academics/academic-calander/'
  AND content ILIKE '%Lorem ipsum%';

-- 3. Normalized child chunk table (no duplicated title/url/metadata)
CREATE TABLE IF NOT EXISTS public.campus_knowledge_chunks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  knowledge_id uuid NOT NULL REFERENCES public.campus_knowledge(id) ON DELETE CASCADE,
  chunk_index integer NOT NULL,
  chunk_text text NOT NULL,
  token_estimate integer NOT NULL DEFAULT 0,
  content_hash text NOT NULL,
  embedding extensions.vector(768) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_campus_knowledge_chunk UNIQUE (knowledge_id, chunk_index)
);

-- 4. Indexes for fast semantic + lexical retrieval
CREATE INDEX IF NOT EXISTS idx_campus_knowledge_chunks_knowledge_id
  ON public.campus_knowledge_chunks (knowledge_id);

CREATE INDEX IF NOT EXISTS idx_campus_knowledge_chunks_embedding_hnsw
  ON public.campus_knowledge_chunks
  USING hnsw (embedding extensions.vector_cosine_ops);

CREATE INDEX IF NOT EXISTS idx_campus_knowledge_chunks_fts
  ON public.campus_knowledge_chunks
  USING gin (to_tsvector('english', chunk_text));

-- 5. Row-Level Security (public read, service_role write)
ALTER TABLE public.campus_knowledge_chunks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read access on campus_knowledge_chunks"
  ON public.campus_knowledge_chunks;

CREATE POLICY "Allow public read access on campus_knowledge_chunks"
  ON public.campus_knowledge_chunks
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- 6. Hybrid RAG Search RPC (Vector Cosine + Full-Text RRF + Parent Join)
CREATE OR REPLACE FUNCTION public.match_campus_chunks(
  query_text text,
  query_embedding extensions.vector(768),
  match_count integer DEFAULT 6,
  filter_category text DEFAULT NULL
)
RETURNS TABLE (
  id uuid,
  knowledge_id uuid,
  category text,
  title text,
  source_url text,
  content text,
  summary text,
  metadata jsonb,
  chunk_index integer,
  similarity double precision,
  fts_rank double precision,
  rank double precision
)
LANGUAGE plpgsql
STABLE
SET search_path = public, extensions
AS $$
DECLARE
  clean_q text := trim(COALESCE(query_text, ''));
  tsq tsquery := CASE
    WHEN length(clean_q) >= 2 THEN websearch_to_tsquery('english', clean_q)
    ELSE NULL
  END;
  pool_limit integer := GREATEST(COALESCE(match_count, 6) * 4, 24);
BEGIN
  RETURN QUERY
  WITH semantic AS (
    SELECT
      c.id,
      c.knowledge_id,
      c.chunk_index,
      c.chunk_text,
      (1.0 - (c.embedding <=> query_embedding))::double precision AS sim_score,
      ROW_NUMBER() OVER (ORDER BY c.embedding <=> query_embedding ASC) AS sem_rank
    FROM public.campus_knowledge_chunks c
    JOIN public.campus_knowledge k ON k.id = c.knowledge_id
    WHERE (filter_category IS NULL OR k.category = filter_category)
    ORDER BY c.embedding <=> query_embedding ASC
    LIMIT pool_limit
  ),
  lexical AS (
    SELECT
      c.id,
      ts_rank_cd(to_tsvector('english', k.title || ' ' || c.chunk_text), tsq)::double precision AS lex_score,
      ROW_NUMBER() OVER (
        ORDER BY ts_rank_cd(to_tsvector('english', k.title || ' ' || c.chunk_text), tsq) DESC
      ) AS lex_rank
    FROM public.campus_knowledge_chunks c
    JOIN public.campus_knowledge k ON k.id = c.knowledge_id
    WHERE tsq IS NOT NULL
      AND (filter_category IS NULL OR k.category = filter_category)
      AND to_tsvector('english', k.title || ' ' || c.chunk_text) @@ tsq
    LIMIT pool_limit
  ),
  combined AS (
    SELECT
      COALESCE(s.id, l.id) AS chunk_id,
      COALESCE(s.sim_score, (1.0 - (c2.embedding <=> query_embedding))::double precision) AS sim_score,
      COALESCE(l.lex_score, 0.0) AS lex_score,
      (
        COALESCE(1.0 / (50.0 + s.sem_rank), 0.0) +
        COALESCE(1.0 / (50.0 + l.lex_rank), 0.0) +
        (CASE WHEN COALESCE(s.sim_score, 0.0) > 0.65 THEN 0.01 * s.sim_score ELSE 0.0 END)
      )::double precision AS rrf_score
    FROM semantic s
    FULL OUTER JOIN lexical l ON s.id = l.id
    JOIN public.campus_knowledge_chunks c2 ON c2.id = COALESCE(s.id, l.id)
  )
  SELECT
    cb.chunk_id AS id,
    ck.knowledge_id,
    pk.category,
    pk.title,
    pk.source_url,
    ck.chunk_text AS content,
    pk.summary,
    pk.metadata,
    ck.chunk_index,
    cb.sim_score AS similarity,
    cb.lex_score AS fts_rank,
    cb.rrf_score AS rank
  FROM combined cb
  JOIN public.campus_knowledge_chunks ck ON ck.id = cb.chunk_id
  JOIN public.campus_knowledge pk ON pk.id = ck.knowledge_id
  ORDER BY cb.rrf_score DESC
  LIMIT COALESCE(match_count, 6);
END;
$$;

-- Grant execute permission to PostgREST roles
GRANT EXECUTE ON FUNCTION public.match_campus_chunks(text, extensions.vector, integer, text)
  TO anon, authenticated, service_role;

-- =============================================================================
-- SECURITY HARDENING: Lock down write access on all public campus tables
-- Ensures anon / authenticated clients have READ-ONLY access (SELECT),
-- preventing unauthenticated data poisoning via Supabase REST / PostgREST.
-- =============================================================================
DO $$
DECLARE
  tbl text;
  pol record;
BEGIN
  FOREACH tbl IN ARRAY ARRAY['campus_knowledge', 'campus_images', 'campus_knowledge_chunks'] LOOP
    IF to_regclass(format('public.%I', tbl)) IS NOT NULL THEN
      EXECUTE format('ALTER TABLE public.%I ENABLE ROW LEVEL SECURITY', tbl);
      EXECUTE format('REVOKE INSERT, UPDATE, DELETE, TRUNCATE ON public.%I FROM anon, authenticated', tbl);
      EXECUTE format('GRANT SELECT ON public.%I TO anon, authenticated', tbl);
      EXECUTE format('GRANT ALL ON public.%I TO service_role', tbl);

      FOR pol IN
        SELECT policyname
        FROM pg_policies
        WHERE schemaname = 'public' AND tablename = tbl AND cmd IN ('INSERT', 'UPDATE', 'DELETE', 'ALL')
      LOOP
        EXECUTE format('DROP POLICY IF EXISTS %I ON public.%I', pol.policyname, tbl);
      END LOOP;

      EXECUTE format(
        'CREATE POLICY %I ON public.%I FOR SELECT TO anon, authenticated USING (true)',
        'Public read only on ' || tbl,
        tbl
      );
    END IF;
  END LOOP;
END $$;
