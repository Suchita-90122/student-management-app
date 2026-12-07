import express from "express";
import cors from "cors";
import initSqlJs from "sql.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, "students.db");
app.use(cors());
app.use(express.json());
let db;
function saveDatabase() {
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}
function getStudents() {
  const result = db.exec("SELECT * FROM students ORDER BY id DESC");
  if (!result.length) return [];
  const { columns, values } = result[0];
  return values.map(row =>
    Object.fromEntries(columns.map((column, index) => [column, row[index]]))
  );
}
function validStudent(student) {
  const { name, email, phone, course, year } = student;
  return name?.trim() && email?.trim() && /^\d{10}$/.test(String(phone))
    && course?.trim() && year?.trim();
}
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", database: "SQLite connected" });
});
app.get("/api/students", (req, res) => {
  res.json({ students: getStudents() });
});
app.post("/api/students", (req, res) => {
  const student = req.body;
  if (!validStudent(student)) {
    return res.status(400).json({ message: "Please provide valid student details." });
  }
  try {
    db.run(
      "INSERT INTO students (name, email, phone, course, year) VALUES (?, ?, ?, ?, ?)",
      [student.name.trim(), student.email.trim(), String(student.phone), student.course.trim(), student.year.trim()]
    );
    saveDatabase();
    res.status(201).json({ message: "Student added successfully." });
  } catch (error) {
    if (error.message.includes("UNIQUE")) {
      return res.status(409).json({ message: "Email already exists." });
    }
    res.status(500).json({ message: "Unable to add student." });
  }
});
app.put("/api/students/:id", (req, res) => {
  const student = req.body;
  if (!validStudent(student)) {
    return res.status(400).json({ message: "Please provide valid student details." });
  }
  try {
    db.run(
      "UPDATE students SET name=?, email=?, phone=?, course=?, year=? WHERE id=?",
      [student.name.trim(), student.email.trim(), String(student.phone), student.course.trim(), student.year.trim(), Number(req.params.id)]
    );
    if (db.getRowsModified() === 0) {
      return res.status(404).json({ message: "Student not found." });
    }
    saveDatabase();
    res.json({ message: "Student updated successfully." });
  } catch (error) {
    if (error.message.includes("UNIQUE")) {
      return res.status(409).json({ message: "Email already exists." });
    }
    res.status(500).json({ message: "Unable to update student." });
  }
});
app.delete("/api/students/:id", (req, res) => {
  db.run("DELETE FROM students WHERE id=?", [Number(req.params.id)]);
  if (db.getRowsModified() === 0) {
    return res.status(404).json({ message: "Student not found." });
  }
  saveDatabase();
  res.json({ message: "Student deleted successfully." });
});
async function startServer() {
  const SQL = await initSqlJs();
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }
  db.run(`
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      course TEXT NOT NULL,
      year TEXT NOT NULL
    )
  `);
  saveDatabase();
  app.listen(PORT, () => {
    console.log(`Student Management API running at http://localhost:${PORT}`);
    console.log("SQLite database connected successfully.");
  });
}
startServer().catch(console.error);
