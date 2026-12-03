INSERT INTO students (sap_id, full_name, email, cgpa) VALUES
  ('5900101', 'Aarav Sharma', 'aarav@stu.upes.ac.in', 8.95),
  ('5900102', 'Meera Nair', 'meera@stu.upes.ac.in', 9.25),
  ('5900103', 'Rohan Verma', 'rohan@stu.upes.ac.in', 8.40)
ON CONFLICT DO NOTHING;

INSERT INTO courses (course_code, title, credits) VALUES
  ('CSFS3008', 'Backend Development', 4),
  ('CSFS3012', 'Distributed Databases', 3)
ON CONFLICT DO NOTHING;

INSERT INTO enrollments (student_id, course_id, grade) VALUES
  (1, 1, 'A+'),
  (2, 1, 'O'),
  (3, 2, 'A')
ON CONFLICT DO NOTHING;
