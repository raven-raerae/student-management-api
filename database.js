
const { Pool } = require("pg");

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false
    }
});

async function initializeDatabase() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL
        )
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS students (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            age INTEGER NOT NULL CHECK (age > 0),
            user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
        )
    `);

    console.log("PostgreSQL tables are ready!");
}

module.exports = {
    query: (text, params) => pool.query(text, params),
    initializeDatabase
};
