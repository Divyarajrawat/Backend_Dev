-- 3NF Normalized Relational Schema
CREATE TABLE departments (
  dept_id INTEGER PRIMARY KEY,
  dept_name TEXT UNIQUE NOT NULL,
  dept_hod TEXT NOT NULL
);

CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  sap_id TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  dept_id INTEGER NOT NULL REFERENCES departments(dept_id)
);

CREATE TABLE courses (
  course_id INTEGER PRIMARY KEY,
  course_code TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  credits INTEGER NOT NULL
);

CREATE TABLE enrollments (
  student_id INTEGER NOT NULL REFERENCES students(student_id),
  course_id INTEGER NOT NULL REFERENCES courses(course_id),
  grade TEXT,
  PRIMARY KEY (student_id, course_id)
);

-- Secondary B-Tree Index for fast lookup by SAP ID & dept_id foreign key
CREATE INDEX idx_students_dept ON students(dept_id);
CREATE INDEX idx_enrollments_course ON enrollments(course_id);
