
const Database = require("better-sqlite3");

// Create or connect to the database
const db = new Database("students.db");

// Create students table
db.prepare(`
    CREATE TABLE IF NOT EXISTS students (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        age INTEGER NOT NULL CHECK(age > 0)
    )
`).run();

console.log("Database connected successfully!");

module.exports = db;
