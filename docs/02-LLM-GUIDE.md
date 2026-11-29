# מדריך LLM: מפתח חינמי וקריאת API ראשונה

LLM (Large Language Model) הוא מודל שפה, כמו זה שמאחורי ChatGPT, ‏Claude או Gemini. במדריך הזה תלמדו לפנות אליו מתוך הקוד שלכן במקום מחלון צ'אט.

## מה זה בעצם "לקרוא ל-LLM"

מודל שפה שיושב אצל ספק הוא שרת כמו כל שרת אחר. שולחים אליו בקשת HTTP מסוג POST עם JSON, ומקבלים JSON בחזרה. בבקשה יש שלושה דברים:

- **model** – שם המודל שרוצים.
- **messages** – השיחה, כמערך של הודעות. לכל הודעה יש `role`:
  - `system` – הוראות קבועות למודל: מה התפקיד שלו ואיך לענות.
  - `user` – מה שהמשתמשת ביקשה.
  - `assistant` – תשובות קודמות של המודל (אם ממשיכים שיחה).
- **מפתח API** – מזהה אתכן מול הספק. נשלח ב-header ולא בגוף הבקשה.

המודל לא זוכר כלום בין בקשה לבקשה. כל מה שהוא צריך לדעת חייב להיות ב-messages.

**טוקנים:** הספק סופר את אורך הקלט והפלט ב"טוקנים" (בערך חלקי מילים). המכסה החינמית מוגבלת במספר בקשות ובמספר טוקנים, לדקה וליום.

## הספק שלנו: Groq

בחרנו ב-[Groq](https://console.groq.com) כי יש לו שכבה חינמית בלי כרטיס אשראי, הוא מהיר מאוד, וה-API שלו בפורמט של OpenAI, שהוא הפורמט הנפוץ ביותר. מה שתלמדו כאן יעבוד כמעט בלי שינוי מול רוב הספקים האחרים.

### משיגים מפתח

1. נרשמים ב-https://console.groq.com (אפשר עם חשבון Google או GitHub).
2. בתפריט: **API Keys** ← **Create API Key**.
3. מעתיקים את המפתח מיד (הוא מתחיל ב-`gsk_`). הוא מוצג פעם אחת בלבד.
4. מדביקים אותו ב-`server/.env`:
   ```
   LLM_API_KEY=gsk_...
   ```
5. מפעילים מחדש את השרת. במסך הבדיקה (או ב-http://localhost:3001/api/health) אמור להופיע שהמפתח נטען.

כל אחת פותחת חשבון משלה. המכסה היא לחשבון, כך שאם כולן ישתמשו באותו מפתח היא תיגמר מהר.

### מגבלות השכבה החינמית

לפי התיעוד של Groq, נכון לנובמבר 2026, למודל `openai/gpt-oss-120b`:

| מגבלה | ערך |
|---|---|
| בקשות לדקה | 30 |
| בקשות ליום | 1,000 |
| טוקנים לדקה | 8,000 |
| טוקנים ליום | 200,000 |

המגבלות משתנות מדי פעם. הערכים המדויקים של החשבון שלכן נמצאים ב-https://console.groq.com/settings/limits.

בפועל המגבלה שתפגשו היא טוקנים לדקה: יצירת סט אחד של כרטיסיות צורכת בערך 1,000–2,000 טוקנים, כך שאפשר ליצור כמה סטים בדקה ולא יותר. כשחורגים, מתקבלת שגיאה 429 ופשוט מחכים דקה.

## בדיקה ראשונה: curl

לפני שכותבים קוד, בודקים שהמפתח עובד. בטרמינל (ב-Windows: Git Bash), עם המפתח שלכן במקום `gsk_...`:

```bash
curl https://api.groq.com/openai/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer gsk_..." \
  -d '{
    "model": "openai/gpt-oss-120b",
    "messages": [
      { "role": "user", "content": "Say hello in Hebrew" }
    ]
  }'
```

אמור לחזור JSON. חפשו בתוכו את `choices[0].message.content`: זו התשובה של המודל.

## אותה קריאה מ-Node

ב-Node יש `fetch` מובנה, בדיוק כמו בדפדפן. לא צריך להתקין שום ספרייה. דוגמה כללית (לא הפתרון של הפרויקט):

```js
async function askModel(question) {
  const response = await fetch(`${process.env.LLM_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.LLM_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL,
      messages: [
        { role: 'system', content: 'You are a friendly assistant. Answer in one sentence.' },
        { role: 'user', content: question },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error(`LLM request failed: ${response.status} ${await response.text()}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
```

שימו לב ששלושת הערכים (כתובת, מפתח, מודל) מגיעים מ-`process.env`, כלומר מקובץ `.env`. כך אפשר להחליף ספק או מודל בלי לגעת בקוד.

## לקבל JSON במקום טקסט חופשי

כדי שהקוד יוכל להשתמש בתשובה, צריך אותה במבנה קבוע. עושים שני דברים יחד:

1. **מבקשים JSON mode** – מוסיפים לגוף הבקשה:
   ```js
   response_format: { type: 'json_object' }
   ```
2. **מתארים ב-system prompt את המבנה המדויק**, למשל:
   ```
   Respond only with JSON in exactly this format: {"city": "...", "country": "..."}
   ```

התשובה עדיין מגיעה כמחרוזת ב-`message.content`, ולכן צריך `JSON.parse`.

JSON mode מבטיח שהתשובה היא JSON תקין. הוא **לא** מבטיח שהשדות הם אלה שביקשתן. לכן תמיד בודקים את המבנה בקוד לפני שמשתמשים בו.

**בונוס:** אפשר לחייב את המודל לסכמה מדויקת עם `response_format: { type: 'json_schema', ... }`. ראו https://console.groq.com/docs/structured-outputs.

## טיפים ל-prompt

- היו ספציפיות: כמה פריטים, באיזה אורך, באיזו שפה.
- תנו דוגמה למבנה הפלט בתוך ה-prompt.
- את ההוראות הקבועות שמים ב-`system`, ואת הקלט של המשתמשת ב-`user`. לא מערבבים.
- משנים דבר אחד בכל פעם ובודקים מה השתנה בתוצאה.

## שגיאות נפוצות

| קוד | משמעות | מה עושים |
|---|---|---|
| 401 | המפתח שגוי או חסר | בודקים את `.env`, שאין רווחים או מירכאות מיותרות, ומפעילים מחדש את השרת |
| 404 / 400 על המודל | שם המודל שגוי או שהמודל הוסר | בודקים את רשימת המודלים ב-console |
| 429 | חריגה מהמכסה | מחכים. ה-header בשם `retry-after` אומר כמה שניות |
| 5xx | תקלה אצל הספק | מנסים שוב בעוד רגע |

## כללי ברזל למפתחות

1. **המפתח חי רק בשרת, בקובץ `.env`.** לא בקוד, לא ב-React, לא ב-README, לא בצילום מסך.
2. כל מה שנמצא בתיקיית `client` מגיע לדפדפן של כל משתמשת, וכל אחת יכולה לקרוא אותו. לכן הדפדפן פונה לשרת שלכן, ורק השרת פונה ל-LLM.
3. לפני כל commit: `git status`. אם `.env` מופיע שם, עוצרים.
4. המפתח דלף (נכנס ל-commit, נשלח בצ'אט, הודבק לכלי AI)? מוחקים אותו ב-console של Groq ויוצרים חדש. מחיקה מהקוד לא מספיקה, כי הוא נשאר בהיסטוריה של Git.
5. לא שולחים למודל מידע אישי או רגיש.

## ספקים חלופיים

אם Groq לא זמין או שהמכסה נגמרה, אפשר להחליף ספק בשינוי של שלוש שורות ב-`.env` בלבד, כי כולם תומכים בפורמט של OpenAI.

**Google Gemini** – מפתח חינמי בלי כרטיס אשראי מ-https://aistudio.google.com/apikey:

```
LLM_API_KEY=המפתח מ-AI Studio
LLM_BASE_URL=https://generativelanguage.googleapis.com/v1beta/openai
LLM_MODEL=gemini-2.5-flash-lite
```

המכסות המדויקות מוצגות בתוך AI Studio. שימו לב שבשכבה החינמית Google משתמשת בתוכן הבקשות לשיפור המוצרים שלה.

**GitHub Models** – לכל חשבון GitHub יש גישה חינמית ומוגבלת למגוון מודלים, עם Personal Access Token בהרשאת `models:read`. פרטים: https://docs.github.com/en/github-models
