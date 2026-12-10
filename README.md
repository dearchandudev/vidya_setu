# 🌉 VidyaSetu

**VidyaSetu** is a bilingual (English & Telugu) full-stack educational guidance platform designed for Indian students from **10th Standard to Degree**. It brings together verified scholarships, free learning resources, career pathways, community updates, and an AI-powered study assistant in one place.

---

## ✨ Key Features

- **Student Authentication & Profile:** JWT-based registration, login (via email or phone), and personalized education-level & language preferences.
- **Dashboard & Announcements:** Real-time active notifications on exam schedules, scholarship deadlines, and academic updates.
- **Scholarship Finder:** Search and filter active state and national scholarships by education level and region.
- **Free Learning Hub:** Curated government portals, MOOCs (NPTEL/SWAYAM), digital libraries, and Telugu/English video resources filtered by class, subject, and language.
- **Career Guidance:** Structured IT and Non-IT roadmaps for **After 10th**, **After Intermediate**, and **After Degree**, complete with entrance exams, next steps, and official portal links.
- **AI Study Assistant:** Powered by the Google Gemini API with automatic model discovery and multi-model fallback—generates structured explanations, revision points, and practice questions in English or Telugu.
- **Bilingual Support:** Seamless toggle between **English** and **తెలుగు (Telugu)** across the interface.

---

## 🛠️ Tech Stack

- **Frontend:** React (Vite), CSS
- **Backend:** Node.js, Express.js, JWT (`jsonwebtoken`), `bcrypt`
- **Database:** PostgreSQL (`pg`)
- **AI Integration:** Google Gemini REST API (`generateContent` with live model fallback)

---

## 📁 Project Structure

```text
vidya_setu/
├── backend/
│   ├── db.js             # PostgreSQL connection pool
│   ├── server.js         # Express API routes & Gemini AI integration
│   ├── .env.example      # Environment variable template
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── components/   # Dashboard, Scholarships, LearningHub, CareerGuidance, AI Assistant
│   └── package.json
├── .gitignore
└── README.md