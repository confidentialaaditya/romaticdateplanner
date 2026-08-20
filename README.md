# Romantic Date Planner 💗

A polished, mobile-first romantic date-planning web app designed for choosing and sending intimate, aesthetic date requests with Bhubaneswar-curated recommendations and email dispatch.

---

## ✨ Features

- **Mood & Date Type Flow**: Seamless step-by-step experience tailored to how you feel.
- **Bhubaneswar Curated Spots**: Filtered recommendations for cafes, romantic dinners, scenic sunset spots, street food, and staycations.
- **Surprise Me 🎲**: Mini-adventure shuffle generator with slot-machine-style itinerary creation.
- **Romantic Invitation Card & Envelope Animation**: Invitation card folds into an animated 3D envelope with a heart seal.
- **Email Delivery**: Instant dispatch of date plans to your partner's inbox via Resend or SMTP.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, Canvas Confetti
- **Backend / Serverless**: Express.js / Vercel Serverless Function with Resend & Nodemailer

---

## 🚀 Quick Start

1. **Clone & Install Dependencies**:
   ```bash
   git clone https://github.com/confidentialaaditya/romaticdateplanner.git
   cd romaticdateplanner
   npm install
   ```

2. **Configure Environment Variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   Add your Resend API Key or Gmail App credentials and target recipient email.

3. **Run Locally**:
   ```bash
   npm run start
   ```
   Open `http://localhost:5173` in your browser.
