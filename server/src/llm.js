export async function generateCards(topic) {
  const response = await fetch(`${process.env.LLM_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.LLM_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL,
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content:
            'You are a helpful study assistant. Generate 5 concise flashcards about the given topic in the same language as the topic. Never use double quotes inside questions or answers (use single quotes if needed). Respond ONLY with valid JSON in this exact format: {"cards": [{"question": "...", "answer": "..."}]}',
        },
        {
          role: 'user',
          content: topic,
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`LLM request failed: ${response.status} ${await response.text()}`);
  }

  const data = await response.json();
  const rawContent = data.choices[0].message.content.trim();
  const cleanJson = rawContent.replace(/^```json\s*/i, '').replace(/```\s*$/, '');
  const parsed = JSON.parse(cleanJson);

  if (!Array.isArray(parsed.cards)) {
    throw new Error('LLM did not return a valid cards array');
  }

  return parsed.cards;
}
