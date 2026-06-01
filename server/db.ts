import { DatabaseSync } from "node:sqlite";

export function initDB(dbPath: string): DatabaseSync {
    const db = new DatabaseSync(dbPath);
    const query = `CREATE TABLE IF NOT EXISTS expenses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        amount REAL NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`;
    db.exec(query);
    db.exec("PRAGMA foreign_keys = ON");
    return db;
}
