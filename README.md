# Quill & Thread

**AI Content & Social Repurposing Studio**  
A creator dashboard that turns long-form blog posts or YouTube transcripts into scheduled, platform-optimized social threads, complete with automated image cropping and background removal.

---

## ✨ Features

- **Rich Text Editor**: TipTap-powered editor for drafting, formatting, and pasting long-form content.
- **YouTube Import**: Automatically fetches and parses transcripts from YouTube URLs.
- **AI Repurposing**: Converts long-form text into platform-specific formats (Twitter/X threads, LinkedIn posts, Instagram carousels, Threads).
- **RAG Style Memory**: Learns your unique writing voice by embedding and retrieving past content samples to guide the AI.
- **Media Studio**: On-device background removal and smart aspect-ratio cropping for all major social platforms.
- **Visual Scheduler**: Calendar view to queue, manage, and track social media publishing.
- **100% Free AI**: Powered by Google Gemini (generous free tier), no paid OpenAI API key required.

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, Vite, Tailwind CSS, TipTap, Zustand, React Query, Lucide Icons |
| **Backend** | Node.js, Express, Prisma ORM, SQLite |
| **AI / ML** | Google Gemini API (`@google/generative-ai`), Custom In-Memory Vector Store (RAG) |
| **Media** | Sharp (image processing), `@imgly/background-removal-node` (ONNX) |
| **Queue / Cron** | BullMQ + Redis (with Node-Cron fallback) |
| **DevOps** | Docker, Docker Compose |

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ 
- npm or yarn
- (Optional) Docker & Docker Compose for containerized server

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/quill-and-thread.git
cd quill-and-thread