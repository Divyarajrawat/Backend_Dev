const { Pool } = require("pg");
require("dotenv").config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://upes_user:upes_password@localhost:5432/upes_backend_db"
});

async function main() {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const joinRes = await client.query(`
      SELECT s.sap_id, s.full_name, c.course_code, c.title, e.grade
      FROM enrollments e
      JOIN students s ON s.student_id = e.student_id
      JOIN courses c ON c.course_id = e.course_id
      ORDER BY s.sap_id
    `);
    console.table(joinRes.rows);

    const aggRes = await client.query(`
      SELECT c.course_code, COUNT(e.enrollment_id) AS enrolled_count, ROUND(AVG(s.cgpa), 2) AS avg_cgpa
      FROM courses c
      LEFT JOIN enrollments e ON e.course_id = c.course_id
      LEFT JOIN students s ON s.student_id = e.student_id
      GROUP BY c.course_code
    `);
    console.table(aggRes.rows);
    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Transaction rolled back:", err.message);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
