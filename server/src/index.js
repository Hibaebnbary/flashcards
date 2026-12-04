import './env.js';
import express from 'express';
import { db } from './db.js';
import { generateCards } from './llm.js';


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

app.get('/api/hello', (req, res) => {
  // res.json({ message: 'שלום!' });
  res.json(new Date().toLocaleTimeString());
});
// TODO (שלב 1): הוסיפו כאן את ה-routes שלכן
app.get('/api/cards', (req, res) => {
  const cards = db.prepare('SELECT * FROM cards ORDER BY id DESC').all();
  res.json(cards);
});

app.post('/api/cards', async (req, res) => {
  const { topic } = req.body;
  if (!topic) {
    return res.status(400).json({ error: 'topic is required' });
  }

  try {
    const cards = await generateCards(topic);
    for (const card of cards) {
      db.prepare('INSERT INTO cards (topic, question, answer) VALUES (?, ?, ?)').run(topic, card.question, card.answer);
    }
    res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: 'Failed to generate cards' });
  }
});

app.delete('/api/cards/:id', (req, res) => {
  db.prepare('DELETE FROM cards WHERE id = ?').run(req.params.id);
  res.status(204).end();
});



app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

