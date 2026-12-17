ASSIGNMENT 1 — MANPOWER SERVICES
Name - Himani Joshi
roll no - 075027

All employee/client/attendance records are synthetic and generated for academic demonstration. No real personal data is used.
Generation seed: 20261216
Employee rows after cleaning: 500
Raw rows: 510

Files:
- data/manpower_raw_with_quality_issues.csv : raw dataset with deliberate quality issues
- data/manpower_employees_clean.csv : cleaned employee collection
- data/manpower_clients.csv : client master collection
- data/manpower_attendance.csv : monthly attendance collection (Jan-Jun 2026)
- data/data_dictionary.csv : field definitions
- data/department_summary.csv : computed summary
- queries/manpower_queries.js : runnable mongosh queries
- charts/ : charts used in the report and PPT

Import from a terminal using mongoimport (adjust paths):
mongoimport --db manpower_db --collection employees --type csv --headerline --file data/manpower_employees_clean.csv
mongoimport --db manpower_db --collection clients --type csv --headerline --file data/manpower_clients.csv
mongoimport --db manpower_db --collection attendance --type csv --headerline --file data/manpower_attendance.csv

Data model:
- employees: one document per employee; client_id references clients.client_id
- clients: one document per client
- attendance: one document per employee-month; employee_id references employees.employee_id

Cleaning decisions:
- Duplicate employee_id: keep first occurrence.
- Department casing: standardise to title case.
- Missing salary: impute department median.
- Attendance outside 0–100: treat as invalid and impute overall median.
