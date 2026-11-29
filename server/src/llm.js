export async function generateCards(topic) {
  return [
    { question: `שאלה ראשונה על ${topic}`, answer: 'תשובה ראשונה' },
    { question: `שאלה שנייה על ${topic}`, answer: 'תשובה שנייה' },
  ];
}
