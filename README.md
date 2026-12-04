# כרטיסיות חכמות (Smart Flashcards)

אפליקציית full-stack ליצירת כרטיסיות לימוד (שאלה ותשובה) באמצעות בינה מלאכותית (LLM). מזינים נושא, השרת מייצר כרטיסיות דרך מודל שפה, שומר אותן במסד נתונים (SQLite), והמסך מציג אותן ככרטיסים מתהפכים עם אפשרות מחיקה.

## מה צריך להתקין מראש

- [Node.js](https://nodejs.org) גרסה 22.13 ומעלה (בדיקה: `node -v`)
- [Git](https://git-scm.com) (בדיקה: `git --version`)
- מפתח API למודל שפה (למשל מ-Google AI Studio / OpenAI)

## איך מריצים את הפרויקט?

צריך שני טרמינלים פתוחים במקביל, אחד לשרת ואחד לקליינט.

**טרמינל 1 – שרת:**

```bash
cd server
npm install
cp .env.example .env
```
פתחו את הקובץ `server/.env` והגדירו בו את מפתח ה-API שלכם (`LLM_API_KEY`), ולאחר מכן הריצו:
```bash
npm run dev
```

**טרמינל 2 – קליינט:**

```bash
cd client
npm install
npm run dev
```

עכשיו פתחו בדפדפן את http://localhost:5173.

## נתיבי ה-API בשרת (Routes)

- `GET /api/health` – בדיקת תקינות השרת, מסד הנתונים והגדרת מפתח ה-LLM.
- `GET /api/cards` – מחזיר את כל הכרטיסיות השמורות במסד הנתונים.
- `POST /api/cards` – מקבל `{ "topic": "..." }`, מייצר כרטיסיות חדשות בעזרת ה-LLM ושומר אותן במסד הנתונים.
- `DELETE /api/cards/:id` – מוחק כרטיסייה לפי ה-`id` שלה.

## מבנה הפרויקט

```
client/               צד לקוח: React + Vite
  src/App.jsx         הקומפוננטה הראשית (טופס יצירה, רשת כרטיסיות ומחיקה)
  src/Flashcard.jsx   קומפוננטת כרטיס מתהפך בלחיצה
  src/index.css       עיצוב האפליקציה ואנימציית ההיפוך
  vite.config.js      מעביר כל בקשה שמתחילה ב-/api אל השרת
server/               צד שרת: Node + Express
  src/index.js        השרת וה-routes
  src/llm.js          החיבור למודל השפה (LLM) ויצירת הכרטיסיות
  src/db.js           החיבור למסד הנתונים (SQLite)
  src/env.js          טוען את קובץ ‎.env
  .env.example        תבנית להגדרות ולמפתח ה-LLM
```
