-- 1. INNER JOIN: Students and their enrolled courses
SELECT s.sap_id, s.full_name, c.course_code, c.title, e.grade
FROM enrollments e
JOIN students s ON s.student_id = e.student_id
JOIN courses c ON c.course_id = e.course_id
ORDER BY s.sap_id;

-- 2. Aggregation: Average CGPA & Enrollment count per course
SELECT c.course_code, COUNT(e.enrollment_id) AS enrolled_count, ROUND(AVG(s.cgpa), 2) AS avg_cgpa
FROM courses c
LEFT JOIN enrollments e ON e.course_id = c.course_id
LEFT JOIN students s ON s.student_id = e.student_id
GROUP BY c.course_code;
