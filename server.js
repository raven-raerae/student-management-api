
require("dotenv").config();

const express = require("express");
const db = require("./database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from .env");
}

app.use(express.json());
app.use(express.static("public"));

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Student Management API is running"
    });
});

// Register
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password || password.length < 8) {
            return res.status(400).json({
                message: "Name, email and password (minimum 8 characters) are required"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await db.query(
            `INSERT INTO users (name, email, password)
             VALUES ($1, $2, $3)
             RETURNING id, name, email`,
            [name.trim(), email.trim().toLowerCase(), hashedPassword]
        );

        res.status(201).json({
            message: "Registration successful",
            user: result.rows[0]
        });
    } catch (error) {
        if (error.code === "23505") {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error(error);
        res.status(500).json({ message: "Registration failed" });
    }
});

// Login
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await db.query(
            "SELECT * FROM users WHERE email = $1",
            [email.trim().toLowerCase()]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = result.rows[0];
        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user.id },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Login failed" });
    }
});

// Authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            message: "Access token required"
        });
    }

    jwt.verify(token, JWT_SECRET, (error, user) => {
        if (error) {
            return res.status(403).json({
                message: "Invalid or expired token"
            });
        }

        req.userId = user.userId;
        next();
    });
}

// Get all students belonging to logged-in user
app.get("/students", authenticateToken, async (req, res) => {
    try {
        const result = await db.query(
            "SELECT id, name, age FROM students WHERE user_id = $1 ORDER BY id",
            [req.userId]
        );

        res.json(result.rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch students" });
    }
});

// Get one student
app.get("/students/:id", authenticateToken, async (req, res) => {
    try {
        const result = await db.query(
            "SELECT id, name, age FROM students WHERE id = $1 AND user_id = $2",
            [req.params.id, req.userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to fetch student" });
    }
});

// Add student
app.post("/students", authenticateToken, async (req, res) => {
    try {
        const { name, age } = req.body;

        if (
            !name ||
            typeof name !== "string" ||
            !name.trim() ||
            !Number.isInteger(Number(age)) ||
            Number(age) <= 0
        ) {
            return res.status(400).json({
                message: "Valid name and positive integer age are required"
            });
        }

        const result = await db.query(
            `INSERT INTO students (name, age, user_id)
             VALUES ($1, $2, $3)
             RETURNING id, name, age`,
            [name.trim(), Number(age), req.userId]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to add student" });
    }
});

// Update student
app.put("/students/:id", authenticateToken, async (req, res) => {
    try {
        const { name, age } = req.body;

        if (
            !name ||
            typeof name !== "string" ||
            !name.trim() ||
            !Number.isInteger(Number(age)) ||
            Number(age) <= 0
        ) {
            return res.status(400).json({
                message: "Valid name and positive integer age are required"
            });
        }

        const result = await db.query(
            `UPDATE students
             SET name = $1, age = $2
             WHERE id = $3 AND user_id = $4
             RETURNING id, name, age`,
            [name.trim(), Number(age), req.params.id, req.userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(result.rows[0]);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to update student" });
    }
});

// Delete student
app.delete("/students/:id", authenticateToken, async (req, res) => {
    try {
        const result = await db.query(
            "DELETE FROM students WHERE id = $1 AND user_id = $2 RETURNING id",
            [req.params.id, req.userId]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Failed to delete student" });
    }
});

// Initialize database before starting server
db.initializeDatabase()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Database initialization failed:", error);
        process.exit(1);
    });
