import { useEffect, useState } from 'react';

function App() {
  const [cards, setCards] = useState([]);
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadCards() {
    const res = await fetch('/api/cards');
    const data = await res.json();
    setCards(data);
  }

  useEffect(() => {
    loadCards();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/cards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'שגיאה ביצירת הכרטיסיות');
      }
      setTopic('');
      loadCards();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container">
      <h1>כרטיסיות חכמות</h1>
      <form className="row" onSubmit={handleSubmit}>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'יוצר…' : 'צרי כרטיסיות'}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul>
        {cards.map((card) => (
          <li key={card.id}>
            {card.topic}: {card.question} - {card.answer}
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;
