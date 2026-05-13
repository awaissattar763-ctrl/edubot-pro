# 📐 EduBot Pro
### Pakistan Board Examination Paper Generator

AI-powered exam paper generator for **Class 1 through University**. Punjab Board · Federal Board · Cambridge aligned.

---

## ✨ Features

- **9 Section Types** — MCQs, True/False, Fill Blanks, Match Column, Definitions, Short Qs, Long Qs, Numericals, Essay
- **13 Classes** — Class 1–12 + University
- **60+ Subjects** with real Punjab/Federal Board book names
- **600+ Chapters** mapped to actual textbooks
- **Answer Key** toggle for teachers
- **Quiz Mode** — attempt the paper interactively with results
- **AI Tutor** — chat about any topic, get board-exam guidance
- Authentic paper layout with student info fields, instructions, watermark

---

## 🚀 Deploy in 5 Minutes

### 1. Get Anthropic API Key
Go to [console.groq.com](https://console.groq.com/) → Create API Key (FREE!)

### 2. Clone & Install
```bash
git clone https://github.com/YOUR_USERNAME/edubot-pro.git
cd edubot-pro
npm install
```

### 3. Local Development
```bash
# Create .env file
echo "GROQ_API_KEY=gsk_your-groq-key-here" > .env

# Start dev server
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

> **Note for local dev:** The `/api/chat` route needs a local server.  
> Easiest option: install [Vercel CLI](https://vercel.com/cli) and run `vercel dev` instead of `npm run dev`.

### 4. Deploy to Vercel

**Option A — Via Vercel Dashboard (Recommended)**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Add Environment Variable:
   - Name: `GROQ_API_KEY`
   - Value: `gsk_your-groq-key-here`
4. Click **Deploy** ✅

**Option B — Via CLI**
```bash
npm i -g vercel
vercel
# Follow prompts, then add env var:
vercel env add GROQ_API_KEY
vercel --prod
```

---

## 📁 Project Structure

```
edubot-pro/
├── api/
│   └── chat.js          ← Serverless API route (Anthropic proxy)
├── src/
│   ├── main.jsx         ← React entry point
│   └── App.jsx          ← Full application (all screens)
├── public/
├── index.html           ← HTML with Google Fonts
├── vite.config.js
├── vercel.json          ← Vercel deployment config
├── package.json
└── .env.example         ← Copy to .env and add your key
```

---

## 💰 Monetization Ideas

| Model | Price |
|---|---|
| Schools (per school/month) | Rs. 2,000–5,000 |
| Teachers (per teacher/month) | Rs. 500–1,000 |
| Coaching Centers | Rs. 3,000–8,000 |
| One-time paper generation | Rs. 50–200 per paper |
| White-label for EdTech startups | Rs. 50,000+ |

---

## 🔧 Tech Stack

- **Frontend** — React 18 + Vite
- **AI** — Groq (llama-3.3-70b-versatile) — FREE & FAST
- **Deployment** — Vercel (free tier works)
- **Fonts** — Playfair Display + Crimson Pro (Google Fonts)
- **No database required** — stateless, serverless

---

## 📞 Support

Built with EduBot Pro AI · Pakistan Curriculum · Class I–XII & University
