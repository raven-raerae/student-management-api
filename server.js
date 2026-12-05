
const express = require("express");
const db = require("./database");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// GET - Get all students
app.get("/students", (req, res) => {
    const students = db.prepare(
        "SELECT * FROM students"
    ).all();

    res.status(200).json(students);
});

// GET - Get student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = db.prepare(
        "SELECT * FROM students WHERE id = ?"
    ).get(id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// POST - Add a student
app.post("/students", (req, res) => {
    const { name, age } = req.body;

    if (
        typeof name !== "string" ||
        name.trim() === "" ||
        !Number.isInteger(age) ||
        age <= 0
    ) {
        return res.status(400).json({
            message: "Valid name and positive integer age are required"
        });
    }

    const result = db.prepare(
        "INSERT INTO students (name, age) VALUES (?, ?)"
    ).run(name.trim(), age);

    const newStudent = db.prepare(
        "SELECT * FROM students WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json(newStudent);
});

// PUT - Update a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const { name, age } = req.body;

    if (
        typeof name !== "string" ||
        name.trim() === "" ||
        !Number.isInteger(age) ||
        age <= 0
    ) {
        return res.status(400).json({
            message: "Valid name and positive integer age are required"
        });
    }

    const result = db.prepare(
        "UPDATE students SET name = ?, age = ? WHERE id = ?"
    ).run(name.trim(), age, id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const updatedStudent = db.prepare(
        "SELECT * FROM students WHERE id = ?"
    ).get(id);

    res.status(200).json(updatedStudent);
});

// DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const result = db.prepare(
        "DELETE FROM students WHERE id = ?"
    ).run(id);

    if (result.changes === 0) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
