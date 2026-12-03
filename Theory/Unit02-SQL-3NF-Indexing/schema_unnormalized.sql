-- Unnormalized (0NF/1NF violation): repeating course list & transitive faculty email
CREATE TABLE unnormalized_enrollments (
  student_id INT,
  student_name TEXT,
  course_codes TEXT,      -- comma-separated multi-valued attribute (violates 1NF)
  dept_name TEXT,
  dept_hod TEXT           -- depends on dept_name, not student_id (violates 3NF)
);
