// החיבור למסד הנתונים (SQLite, מובנה ב-Node - אין מה להתקין).
// כל מסד הנתונים הוא קובץ אחד: server/data/app.db
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const dataDir = path.join(import.meta.dirname, '..', 'data');
mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(path.join(dataDir, 'app.db'));

// גורם ל-SQLite לאכוף FOREIGN KEY (כבוי כברירת מחדל).
db.exec('PRAGMA foreign_keys = ON');

// TODO (שלב 1): צרו כאן את הטבלאות עם db.exec(`CREATE TABLE IF NOT EXISTS ...`)
db.exec(`
  CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    topic TEXT NOT NULL, 
    question TEXT NOT NULL,
    answer TEXT NOT NULL
  )
`);
