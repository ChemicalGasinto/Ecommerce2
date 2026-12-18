import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'node:url';
import { products, categories } from './seed/products.js';

export const db = new DatabaseSync(fileURLToPath(new URL('../fernwood.db', import.meta.url)));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'customer', created TEXT DEFAULT CURRENT_TIMESTAMP);
  CREATE TABLE IF NOT EXISTS categories (id TEXT PRIMARY KEY, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, data TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY, userId INTEGER, items TEXT NOT NULL, shipping TEXT NOT NULL,
    method TEXT NOT NULL, total REAL NOT NULL, status TEXT NOT NULL DEFAULT 'Pending', created TEXT DEFAULT CURRENT_TIMESTAMP);
`);

// Seed once from the frontend's mock catalog
for (const [table, rows] of [['categories', categories], ['products', products]]) {
  if (db.prepare(`SELECT COUNT(*) n FROM ${table}`).get().n) continue;
  const insert = db.prepare(`INSERT INTO ${table} VALUES (?, ?)`);
  for (const row of rows) insert.run(row.id, JSON.stringify(row));
}

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (ADMIN_EMAIL && ADMIN_PASSWORD) {
  db.prepare("INSERT OR IGNORE INTO users (name, email, password, role) VALUES ('Admin', ?, ?, 'admin')")
    .run(ADMIN_EMAIL.toLowerCase(), bcrypt.hashSync(ADMIN_PASSWORD, 12));
}

export const all = (table) => db.prepare(`SELECT data FROM ${table}`).all().map((r) => JSON.parse(r.data));
