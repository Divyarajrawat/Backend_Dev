# Assignment 2 Analytical Report: PostgreSQL JSONB vs MongoDB

## 1. Executive Summary
Modern backend applications often store semi-structured attributes (user preferences, variable product specs, nested telemetry) alongside strict transactional records. Both **PostgreSQL (`JSONB`)** and **MongoDB (`BSON`)** solve this problem through fundamentally different storage engines and operational trade-offs.

## 2. Storage & Binary Representation
- **PostgreSQL `JSONB`**: Parses JSON into a decomposed binary format at write time, stripping whitespace, deduplicating keys, and enabling direct path traversal (`->`, `->>`, `@>`) without re-parsing text.
- **MongoDB `BSON`**: Native binary JSON supporting richer scalar types (`ObjectId`, `Decimal128`, `Date`, `BinData`) as the primary document model.

## 3. Indexing Strategies
| Query Pattern | PostgreSQL JSONB | MongoDB |
|---|---|---|
| Containment / Array Membership | `CREATE INDEX ... USING GIN (profile)` (`@>`) | Multikey B-Tree `createIndex({ skills: 1 })` |
| Single Nested Key Equality | Expression B-Tree `((profile->>'cgpa')::numeric)` | Compound/Dot-notation B-Tree `{ "internship.company": 1 }` |
| Key Existence (`?`) | Native GIN operator (`profile ? 'internship'`) | `$exists: true` |

## 4. Relational Joins & ACID Guarantees
- **PostgreSQL** enforces foreign keys, `CHECK` constraints, and multi-table serializable ACID transactions natively across hybrid relational + JSONB columns.
- **MongoDB** excels at horizontal sharding, high-throughput document writes, and aggregation pipelines (`$lookup`, `$unwind`), with multi-document transactions added over replica sets.

## 5. Recommendation Matrix
- Choose **PostgreSQL JSONB** when 80% of your data is relational (users, orders, ledger) and 20% is variable metadata.
- Choose **MongoDB** when data is deeply polymorphic, write-heavy, or requires built-in horizontal sharding across replica sets.
