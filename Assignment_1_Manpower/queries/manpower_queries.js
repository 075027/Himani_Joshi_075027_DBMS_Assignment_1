// ASSIGNMENT 1 — Manpower Services
// Run in mongosh after importing the CSV files as collections.
// Example imports (run in terminal, not inside mongosh):
// mongoimport --db manpower_db --collection employees --type csv --headerline --file manpower_employees_clean.csv
// mongoimport --db manpower_db --collection clients --type csv --headerline --file manpower_clients.csv
// mongoimport --db manpower_db --collection attendance --type csv --headerline --file manpower_attendance.csv

use("manpower_db");

// 1. Count employees
db.employees.countDocuments({});

// 2. Employees in Security
db.employees.find({ department: "Security" }, { _id: 0, employee_id: 1, name: 1, salary_inr: 1 });

// 3. Employees earning above INR 25,000
db.employees.find({ salary_inr: { $gt: 25000 } }, { _id: 0, employee_id: 1, name: 1, department: 1, salary_inr: 1 });

// 4. Average salary by department
db.employees.aggregate([
  { $group: { _id: "$department", employee_count: { $sum: 1 }, avg_salary: { $avg: "$salary_inr" } } },
  { $sort: { avg_salary: -1 } }
]);

// 5. Average attendance by department
db.employees.aggregate([
  { $group: { _id: "$department", avg_attendance_pct: { $avg: "$attendance_pct" }, employees: { $sum: 1 } } },
  { $sort: { avg_attendance_pct: -1 } }
]);

// 6. Join employees to client master (reference by client_id)
db.employees.aggregate([
  { $lookup: { from: "clients", localField: "client_id", foreignField: "client_id", as: "client" } },
  { $unwind: "$client" },
  { $project: { _id: 0, employee_id: 1, name: 1, department: 1, client_name: "$client.client_name" } },
  { $limit: 10 }
]);

// 7. Attendance records for one employee
db.attendance.find({ employee_id: "EMP0001" }).sort({ month: 1 });

// 8. Validation checks
db.employees.countDocuments({ salary_inr: { $lte: 0 } });
db.employees.countDocuments({ attendance_pct: { $lt: 0 } });
db.employees.countDocuments({ attendance_pct: { $gt: 100 } });
