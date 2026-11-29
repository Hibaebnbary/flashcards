# כרטיסיות חכמות – פרויקט הכנה להאקתון

אפליקציית full-stack קטנה: כותבים נושא, מודל שפה (LLM) מייצר כרטיסיות לימוד (שאלה ותשובה), והן נשמרות במסד נתונים ומוצגות ככרטיסים מתהפכים.

הפרויקט מיועד למי שפוגשת את הכלים האלה בפעם הראשונה.

בדרך תתרגלו את כל הכלים של ההאקתון: **Git, GitHub, React, Node, מסד נתונים וקריאת API ל-LLM**.

הפרויקט הזה הוא רק שלד. את האפליקציה עצמה אתן בונות, לפי המדריך.

## מה צריך להתקין מראש

- [Node.js](https://nodejs.org) גרסה 22.13 ומעלה (בדיקה: `node -v`)
- [Git](https://git-scm.com) (בדיקה: `git --version`). ב-Windows מומלץ להריץ את כל הפקודות ב-**Git Bash**, שמותקן יחד עם Git
- חשבון [GitHub](https://github.com), ולוודא ש-`git push` עובד מהמחשב שלכן
- עורך קוד (למשל VS Code)

## הרצה ראשונה

צריך שני טרמינלים פתוחים במקביל, אחד לשרת ואחד לקליינט.

**טרמינל 1 – שרת:**

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

**טרמינל 2 – קליינט:**

```bash
cd client
npm install
npm run dev
```

עכשיו פתחו בדפדפן את http://localhost:5173. אם מופיעים ✓ ליד הקליינט, השרת ומסד הנתונים, הכול מוכן. (ה-✓ של מפתח ה-LLM יופיע רק בשלב 3.)

## מבנה הפרויקט

```
client/            צד לקוח: React + Vite
  src/App.jsx      הקומפוננטה הראשית
  src/index.css    עיצוב בסיסי מוכן, כולל כרטיס מתהפך
  vite.config.js   מעביר כל בקשה שמתחילה ב-/api אל השרת
server/            צד שרת: Node + Express
  src/index.js     השרת וה-routes
  src/db.js        החיבור למסד הנתונים (SQLite)
  src/env.js       טוען את קובץ ‎.env
  .env.example     תבנית להגדרות ולמפתח ה-LLM
docs/
  00-CONCEPTS.md      מושגי יסוד: שרת, קליינט, HTTP, React, Git
  01-BUILD-GUIDE.md   המדריך לבנייה, שלב אחר שלב
  02-LLM-GUIDE.md     איך משיגים מפתח חינמי ואיך קוראים ל-LLM
AGENTS.md          הנחיות לעוזר AI: מדריך, לא כותב במקומכן
```

## מאיפה מתחילים?

קראו קודם את [docs/00-CONCEPTS.md](docs/00-CONCEPTS.md) (עשר דקות), ואז פתחו את [docs/01-BUILD-GUIDE.md](docs/01-BUILD-GUIDE.md) והתחילו משלב 0.
