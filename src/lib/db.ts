import { mkdirSync } from "fs";
import path from "path";
// node:sqlite — ماژول داخلی Node 22 (بدون نیاز به هیچ دانلود/کامپایل باینری)
import { DatabaseSync } from "node:sqlite";

/**
 * لایه دیتابیس — SQLite داخلیِ Node (node:sqlite)
 * جدول‌ها در اولین اجرا به‌صورت خودکار ساخته می‌شوند.
 * مسیر فایل دیتابیس از متغیر DB_PATH خوانده می‌شود (پیش‌فرض: ./data/app.db)
 */

export interface FeedbackRow {
  id: number;
  name: string | null;
  rating: number;
  type: string;
  message: string;
  createdAt: string;
}

const dbPath = process.env.DB_PATH || path.join(process.cwd(), "data", "app.db");

mkdirSync(path.dirname(dbPath), { recursive: true });

const db = new DatabaseSync(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS feedback (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 10),
    type TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

const insertStmt = db.prepare(
  "INSERT INTO feedback (name, rating, type, message) VALUES (?, ?, ?, ?)"
);

const getOneStmt = db.prepare(
  "SELECT id, name, rating, type, message, created_at AS createdAt FROM feedback WHERE id = ?"
);

const listStmt = db.prepare(
  "SELECT id, name, rating, type, message, created_at AS createdAt FROM feedback ORDER BY id DESC"
);

/** ثبت یک نظر جدید — برمی‌گرداند ردیف ثبت‌شده */
export function insertFeedback(input: {
  name: string | null;
  rating: number;
  type: string;
  message: string;
}): FeedbackRow {
  const result = insertStmt.run(
    input.name,
    input.rating,
    input.type,
    input.message
  );
  return getOneStmt.get(result.lastInsertRowid) as unknown as FeedbackRow;
}

/** لیست همه نظرها (برای پنل مدیریت آینده) */
export function listFeedback(): FeedbackRow[] {
  return listStmt.all() as unknown as FeedbackRow[];
}
