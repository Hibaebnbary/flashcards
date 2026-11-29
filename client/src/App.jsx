import { useEffect, useState } from 'react';

// מסך הפתיחה הזה רק בודק שהקליינט, השרת ומסד הנתונים מחוברים.
// בשלב 2 תחליפו אותו באפליקציה האמיתית.
function App() {
  const [cards, setCards] = useState([]);

  async function loadCards() {
    const res = await fetch('/api/cards');
    const data = await res.json();
    setCards(data);
  }

  useEffect(() => {
    loadCards();
  }, []);
  const [topic, setTopic] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    await fetch('/api/cards', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    });
    setTopic('');
    loadCards();
  }

  return (
    <main className="container">
      <form className="row" onSubmit={handleSubmit}>
      <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} />
      <button type="submit">צרי כרטיסיות</button>
    </form>

      <h1>הפתקים שלי</h1>
      <ul>
        {cards.map((card) => (
          <li key={card.id}>{card.topic}: {card.question} - {card.answer}</li>
        ))}
      </ul>
    </main>
  );
}


export default App;
