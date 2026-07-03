const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'chat.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

function getMessages(limit = 100) {
  return db
    .prepare(
      `SELECT id, username, content, created_at AS createdAt
       FROM messages
       ORDER BY id ASC
       LIMIT ?`
    )
    .all(limit);
}

function saveMessage(username, content) {
  const result = db
    .prepare('INSERT INTO messages (username, content) VALUES (?, ?)')
    .run(username, content);

  return db
    .prepare(
      `SELECT id, username, content, created_at AS createdAt
       FROM messages
       WHERE id = ?`
    )
    .get(result.lastInsertRowid);
}

module.exports = { getMessages, saveMessage };
