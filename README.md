# 🎓 AI Campus Buddy - JK Lakshmipat University (JKLU)

[![Project Status](https://img.shields.io/badge/Status-Complete-brightgreen.svg)](#)
[![Hackathon](https://img.shields.io/badge/Hackathon-2026-blue.svg)](#)
[![AI Engine](https://img.shields.io/badge/AI-Gemini%203.1%20Flash%20Lite-orange.svg)](#)
[![Backend](https://img.shields.io/badge/Database-Supabase%20PostgreSQL-3ECF8E.svg)](#)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](#)

> **AI Campus Buddy** is an intelligent, emotionally aware AI campus mentor and guide built for freshers and students at **JK Lakshmipat University (JKLU), Jaipur**. Developed by **Nitin Sharma** (son of Mr. Kishan Lal Sharma) and **Sanjay Sharma** (son of Mr. Nathu Lal Sharma) — B.Tech CSE (AI), 1st Semester students from Chomp village, Jaipur.

---

## 🌟 Key Highlights & Innovations

### 1. 🚁 Cinematic Campus Immersion & 3D Glass Onboarding
- **Razor-Sharp 1080p Drone Visuals**: Smooth, high-definition opening video showcasing JKLU's academic blocks, green lawns, and state-of-the-art infrastructure.
- **3D Crystal Glass Interactive Dialog**: Personalized onboarding card capturing student name, section (Sec A to J), academic year, and roll number with zero text clipping, smooth micro-interactions, and custom audio taps.

### 2. ⚡ Lightning-Fast Gemini 3.1 Flash Lite Engine
- Powered by Google's **Gemini 3.1 Flash Lite** API with optimized sub-1.5s response latency.
- Snappy word token streaming engine delivering human-like conversational speed (~120ms total render).
- Fallback resilience to secondary high-availability endpoints.

### 3. 📅 Real-Time Temporal Awareness & Academic Calendar Grounding
- **Jaipur / IST Timezone Integration**: Real-time date and day calculations.
- **Academic Calendar Intelligence**: Tracks official university holidays, semester dates, mid-term/end-term exams, jury evaluations, vacations, and special celebrations.
- **Special Event Override**: Automatically recognizes events like **Founder's Day and Annual Convocation** where classes/labs are suspended, preventing schedule hallucinations.
- **Personalized Section Timetables**: Immediate lecture schedules, faculty details, and room numbers (e.g., EB1-103) tailored to the student's assigned section.

### 4. 📸 Verified Photo Cards & Visual Grounding
- Supabase-backed PostgreSQL image repository.
- Renders high-resolution verified photo cards directly below chat bubbles for campus facilities, hostels, LRC library, and faculty profiles.
- Strict anti-hallucination layer preventing broken markdown links.

### 5. 🎧 Web Audio API Synthesizer
- Built-in dynamic procedural audio engine for button taps, entry sounds, and response chimes.
- Pure client-side synthesis without heavy external audio files.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend UI** | HTML5, CSS3 (Modern Glassmorphism, Responsive CSS Grid & Flexbox) |
| **Logic & Engine** | Pure Modern JavaScript (ES6+ Classes, Async/Await, Web Audio API) |
| **Generative AI** | Google Gemini 3.1 Flash Lite (`@google/genai` beta endpoint) |
| **Database & Vector KB** | Supabase (PostgreSQL with RPC functions & Edge Functions) |
| **Media & Assets** | WebP compressed imagery, H.264 optimized 1080p drone video |
| **Presentation** | Included `.pdf` and `.pptx` presentation decks |

---

## 📁 Repository Structure

```
├── assets/                          # Official brand logos, verified photos, drone video
│   ├── college-logo.svg
│   ├── college-logo.png
│   ├── jklu-drone-banner.mp4
│   └── ...
├── css/
│   └── style.css                    # Unified stylesheet with 3D glass card & themes
├── js/
│   ├── app.js                       # Application entry point & orchestration
│   ├── audio.js                     # Procedural Web Audio API sound synthesizer
│   ├── chat.js                      # Core ChatEngine, Gemini API, temporal & calendar logic
│   ├── intro.js                     # Cinematic camera and transition controller
│   ├── timetable_data.js            # First semester timetables & Section A-J mappings
│   ├── timetable_by_day.json        # Structured JSON timetable dataset
│   └── welcome.js                   # Interactive onboarding & student profile modal
├── scripts/                         # Knowledge base ingestion & data sync scripts
│   ├── ingest_timetable_and_calendar.js
│   ├── campus_knowledge_data.js
│   ├── sync_all_crawled_data_to_supabase.js
│   └── test_context_resolution.js
├── supabase/
│   └── functions/                   # Supabase edge functions
├── AI_Campus_Buddy_Presentation.pdf # Hackathon project presentation (PDF)
├── AI_Campus_Buddy_Presentation.pptx# Hackathon project presentation (PowerPoint)
├── index.html                       # Main single-page web app entry
└── README.md
```

---

## 🚀 Getting Started

### Local Setup (No Build Step Required)
1. Clone this repository:
   ```bash
   git clone https://github.com/nitinsharma666/hackathon.git
   cd hackathon
   ```
2. Serve locally using any lightweight HTTP server:
   - **VS Code**: Install "Live Server" extension and click **Go Live**.
   - **Python**:
     ```bash
     python -m http.server 3000
     ```
   - **Node.js**:
     ```bash
     npx serve .
     ```
3. Open `http://localhost:3000` in your browser.

---

## 👨‍💻 Developer & Project Credits

* **Developers**: **Nitin Sharma** (S/o Mr. Kishan Lal Sharma) & **Sanjay Sharma** (S/o Mr. Nathu Lal Sharma)
* **Program**: B.Tech CSE (AI) — 1st Semester
* **Institution**: JK Lakshmipat University (JKLU), Jaipur
* **Hometown**: Chomp Village, Jaipur (Rajasthan)
* **Creators Photo**: ![Nitin Sharma & Sanjay Sharma](assets/creators-nitin-sanjay.jpg)
* **Project**: AI Campus Buddy (Joint AI Campus Mentor Project)

---

## 📄 License
This project is open-source under the [MIT License](LICENSE).
