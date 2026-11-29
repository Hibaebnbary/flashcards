import { useEffect, useState } from 'react';

// מסך הפתיחה הזה רק בודק שהקליינט, השרת ומסד הנתונים מחוברים.
// בשלב 2 תחליפו אותו באפליקציה האמיתית.
function App() {
  const [health, setHealth] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => setHealth(data))
      .catch(() => setError(true));
  }, []);

  return (
    <main className="container">
      <h1>כרטיסיות חכמות</h1>
      <p className="subtitle">בדיקת חיבורים</p>

      <ul className="status-list">
        <li>{mark(true)} הקליינט (React) רץ</li>
        <li>{mark(health?.server, error)} השרת (Node) עונה</li>
        <li>{mark(health?.database, error)} מסד הנתונים מחובר</li>
        <li>{mark(health?.llmKeyLoaded, error)} מפתח ה-LLM נטען מקובץ ‎.env (נדרש רק בשלב 3)</li>
      </ul>

      {error && (
        <p className="error">לא הצלחתי להגיע לשרת. האם הרצתן npm run dev בתיקיית server?</p>
      )}
    </main>
  );
}

function mark(value, error) {
  if (error) return '✗';
  if (value === undefined) return '…';
  return value ? '✓' : '✗';
}

export default App;
