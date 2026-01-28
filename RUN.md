# How to Run LabAssist

## Standard Ports
- **Backend API**: http://localhost:8000
- **Frontend UI**: http://localhost:3000

## Commands

### Backend (Terminal 1)
```bash
cd C:\Users\archi\Desktop\spin
.\.venv\Scripts\Activate.ps1
cd backend
uvicorn api:app --reload --port 8000
```

### Frontend (Terminal 2)
```bash
cd C:\Users\archi\Desktop\spin\frontend
npm run dev
```

## Quick Start (Copy & Paste)

**Terminal 1 - Backend:**
```powershell
cd C:\Users\archi\Desktop\spin; .\.venv\Scripts\Activate.ps1; cd backend; uvicorn api:app --reload --port 8000
```

**Terminal 2 - Frontend:**
```powershell
cd C:\Users\archi\Desktop\spin\frontend; npm run dev
```

## Access URLs
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- Health Check: http://localhost:8000/health

## Prerequisites
- MongoDB running on localhost:27017
- Python virtual environment set up in `.venv`
- Node modules installed in `frontend/`
- GROQ_API_KEY in `backend/.env` for AI responses
