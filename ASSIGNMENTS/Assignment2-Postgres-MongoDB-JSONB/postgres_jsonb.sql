-- PostgreSQL JSONB Schema, GIN Indexing & Analytical Queries
CREATE TABLE IF NOT EXISTS student_profiles (
  id SERIAL PRIMARY KEY,
  sap_id VARCHAR(20) UNIQUE NOT NULL,
  profile JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- GIN index for fast @> containment and ? key-existence queries
CREATE INDEX IF NOT EXISTS idx_profiles_gin ON student_profiles USING GIN (profile);

INSERT INTO student_profiles (sap_id, profile) VALUES
  ('5900101', '{"name":"Aarav","skills":["Python","FastAPI","Docker"],"cgpa":8.9,"internship":{"company":"CloudScale","months":6}}'),
  ('5900102', '{"name":"Meera","skills":["Node.js","PostgreSQL","React"],"cgpa":9.2,"internship":{"company":"FinEdge","months":3}}'),
  ('5900103', '{"name":"Rohan","skills":["Django","Docker","Linux"],"cgpa":8.5}')
ON CONFLICT (sap_id) DO NOTHING;

-- 1. Containment query using GIN index
EXPLAIN ANALYZE
SELECT sap_id, profile->>'name' AS student_name
FROM student_profiles
WHERE profile @> '{"skills": ["Docker"]}';

-- 2. Nested JSON path extraction
SELECT sap_id, profile->'internship'->>'company' AS company
FROM student_profiles
WHERE profile ? 'internship';
