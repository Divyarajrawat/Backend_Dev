// MongoDB Document Queries & Multikey Indexing
db = db.getSiblingDB("jsonb_lab");

db.student_profiles.drop();
db.student_profiles.insertMany([
  { sap_id: "5900101", name: "Aarav", skills: ["Python", "FastAPI", "Docker"], cgpa: 8.9, internship: { company: "CloudScale", months: 6 } },
  { sap_id: "5900102", name: "Meera", skills: ["Node.js", "PostgreSQL", "React"], cgpa: 9.2, internship: { company: "FinEdge", months: 3 } },
  { sap_id: "5900103", name: "Rohan", skills: ["Django", "Docker", "Linux"], cgpa: 8.5 }
]);

// Multikey B-Tree index on array field
db.student_profiles.createIndex({ skills: 1 });
db.student_profiles.createIndex({ sap_id: 1 }, { unique: true });

// Query matching array element + explain execution stats
printjson(
  db.student_profiles.find({ skills: "Docker" }, { sap_id: 1, name: 1, _id: 0 }).explain("executionStats")
);

// Existence query on nested object
printjson(
  db.student_profiles.find({ internship: { $exists: true } }, { sap_id: 1, "internship.company": 1, _id: 0 }).toArray()
);
