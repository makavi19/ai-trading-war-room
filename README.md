# AI Trading War Room

An institutional AI hedge fund operating system with a futuristic dashboard.

## Overview
This platform is an AI-powered multi-agent trading command center. It integrates real Gemini AI (with a seamless mock fallback), real Backtrader backtesting, real-time WebSocket events, and a stunning Next.js 15 frontend.

## Architecture
- **Frontend:** Next.js 15 App Router, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, Zustand.
- **Backend:** FastAPI, Python, WebSockets, Backtrader.
- **Database:** Supabase PostgreSQL.
- **AI:** Google Gemini API.

## Setup Instructions

### Environment Variables
1. Copy `.env.example` to `.env` in the root (for Docker) or in respective directories.
2. Fill in the required variables (e.g., `GEMINI_API_KEY`). If omitted, the app runs in mock mode.

### Running with Docker (Recommended)
1. Ensure Docker and Docker Compose are installed.
2. Run:
   ```bash
   docker compose up --build
   ```
3. Open `http://localhost:3000` to access the dashboard.
4. The backend is available at `http://localhost:8000`.

### Local Development
**Backend:**
```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

### Database
Run the `database/schema.sql` and `database/seed.sql` in your Supabase project's SQL editor to setup the tables and mock data.
