
const express = require("express");

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Temporary student database
let students = [
    { id: 1, name: "Aarav", age: 19 },
    { id: 2, name: "Priya", age: 20 }
];

// GET - Get all students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// GET - Get a student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.status(200).json(student);
});

// POST - Add a new student
app.post("/students", (req, res) => {
    const { name, age } = req.body;

    if (!name || !Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            message: "Valid name and age are required"
        });
    }

    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

// PUT - Update a student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    const { name, age } = req.body;

    if (!name || !Number.isInteger(age) || age <= 0) {
        return res.status(400).json({
            message: "Valid name and age are required"
        });
    }

    student.name = name;
    student.age = age;

    res.status(200).json(student);
});

// DELETE - Delete a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students = students.filter(s => s.id !== id);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
