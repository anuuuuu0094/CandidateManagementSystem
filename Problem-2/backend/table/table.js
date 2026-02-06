const pool = require("../config/db");

const createtable = `
CREATE TABLE IF NOT EXISTS candidates (
    id SERIAL PRIMARY KEY,

    name TEXT NOT NULL,

    age INTEGER NOT NULL,

    email TEXT UNIQUE NOT NULL,

    phone TEXT,

    skills TEXT,

    experience TEXT,

    applied_position TEXT,

   status TEXT DEFAULT 'Applied',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
`;

async function createTable() {
  try {
    await pool.query(createtable);

    console.log("✅ Candidates table created successfully");
  } catch (err) {
    console.log("❌ Table Create Error:", err.message);
  } finally {
    pool.end();
  }
}

createTable();
