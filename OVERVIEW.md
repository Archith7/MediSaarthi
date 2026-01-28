# LabAssist - Project Overview

## 📁 Project Structure

```
spin/
├── backend/                    # Python FastAPI Backend
│   ├── api.py                 # Main API server
│   ├── api_v2.py              # V2 endpoints
│   ├── main.py                # CLI entry point
│   ├── requirements.txt       # Python dependencies
│   ├── .env                   # Environment config
│   ├── config/                # Configuration modules
│   │   ├── canonical_mappings_v2.py
│   │   ├── unit_mappings.py
│   │   ├── reference_ranges.py
│   │   └── thresholds.py
│   ├── db/                    # Database models
│   │   └── models.py
│   ├── modules/               # Core processing
│   │   ├── ai_parser_v2.py
│   │   ├── ingestion_v2.py
│   │   ├── query_builder_v2.py
│   │   ├── query_executor.py
│   │   └── response_generator.py
│   ├── images/                # Sample lab reports
│   └── static/                # Legacy HTML UI
│
├── frontend/                  # React + Vite Frontend
│   ├── src/
│   │   ├── App.jsx           # Main application
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js        # Vite config with proxy
│   └── tailwind.config.js    # Tailwind CSS config
│
├── start.bat                  # Windows startup script
├── start.sh                   # Linux/Mac startup script
├── README.md                  # Main documentation
└── .gitignore                # Git ignore rules
```

## 🚀 Quick Start

### Option 1: Use Startup Scripts

**Windows:**
```cmd
start.bat
```

**Linux/Mac:**
```bash
chmod +x start.sh
./start.sh
```

### Option 2: Manual Start

**Terminal 1 - Backend:**
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
pip install -r requirements.txt
uvicorn api:app --reload --port 8001
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Access Points

- **Frontend UI**: http://localhost:3000
- **Backend API**: http://localhost:8001
- **API Docs**: http://localhost:8001/docs
- **Health Check**: http://localhost:8001/health

## 🔧 Configuration

### Backend (.env in backend/)
```env
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=lab_assistant
GROQ_API_KEY=your_api_key_here
```

### Frontend (vite.config.js)
Already configured with proxy to backend:
- `/api` → `http://localhost:8001/api`
- `/health` → `http://localhost:8001/health`

## 📊 Features

### Backend
- ✅ RESTful API with FastAPI
- ✅ MongoDB integration with Motor (async)
- ✅ Natural language query processing
- ✅ Canonical test name normalization
- ✅ Unit conversion and validation
- ✅ Reference range checking
- ✅ AI-powered query parsing (Groq)

### Frontend
- ✅ Modern React UI with Tailwind CSS
- ✅ Real-time dashboard with charts
- ✅ Natural language query interface
- ✅ Patient management
- ✅ Abnormal result tracking
- ✅ Responsive design

## 🧪 Testing

```bash
cd backend
python test_api.py
python test_query.py
python test_ingestion.py
```

## 📝 Development Workflow

1. Make sure MongoDB is running
2. Start backend server (port 8001)
3. Start frontend dev server (port 3000)
4. Frontend automatically proxies API calls to backend
5. Changes auto-reload in both servers

## 🗄️ Database

Collections in MongoDB:
- `lab_tests` - Normalized lab test results
- `queries` - Query logs and analytics

## 📦 Deployment

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn api:app --host 0.0.0.0 --port 8001
```

### Frontend
```bash
cd frontend
npm run build
# Serve the dist/ folder with any static server
```

## 🛠️ Tech Stack Summary

| Component | Technology |
|-----------|-----------|
| Backend Framework | FastAPI |
| Database | MongoDB |
| AI/LLM | Groq API |
| Frontend Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Icons | Lucide React |

## 📖 API Usage Examples

```bash
# Health check
curl http://localhost:8001/health

# Natural language query
curl -X POST http://localhost:8001/api/query \
  -H "Content-Type: application/json" \
  -d '{"query": "Show patients with low hemoglobin"}'

# Get statistics
curl http://localhost:8001/api/stats

# Get patients
curl http://localhost:8001/api/patients
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - See LICENSE file for details
