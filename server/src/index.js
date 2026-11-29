import './env.js';
import express from 'express';
import { db } from './db.js';

const app = express();
const PORT = process.env.PORT || 3001;

// מאפשר לקרוא JSON שנשלח בגוף הבקשה (req.body)
app.use(express.json());

// בדיקת תקינות - הקליינט משתמש בה כדי לוודא שהכול מחובר.
app.get('/api/health', (req, res) => {
  const row = db.prepare('SELECT 1 AS ok').get();
  res.json({
    server: true,
    database: row.ok === 1,
    llmKeyLoaded: Boolean(process.env.LLM_API_KEY),
  });
});

// TODO (שלב 1): הוסיפו כאן את ה-routes שלכן

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
