// SQLite access. Uses node:sqlite, which ships with Node 22.5+.
import { DatabaseSync } from 'node:sqlite';

const db = new DatabaseSync(process.env.DB_PATH || 'data.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS links (
    code       TEXT PRIMARY KEY,
    url        TEXT NOT NULL,
    clicks     INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const insertStmt = db.prepare('INSERT INTO links (code, url) VALUES (?, ?)');
const findStmt = db.prepare('SELECT * FROM links WHERE code = ?');
const clickStmt = db.prepare('UPDATE links SET clicks = clicks + 1 WHERE code = ?');

export function insertLink(code, url) {
  insertStmt.run(code, url);
}

export function findLink(code) {
  return findStmt.get(code);
}

export function countClick(code) {
  clickStmt.run(code);
}
