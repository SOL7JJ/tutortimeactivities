const Database = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "database.sqlite");
const db = new Database(dbPath); // creates file if it doesn't exist

// Recommended pragmas
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

module.exports = db;
