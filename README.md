# LabAssist - AI-Powered Lab Report Analytics

Complete system for lab report processing, analysis, and natural language querying with a modern web interface.

## 🏗️ Project Structure

```
spin/
├── backend/           # FastAPI backend server
│   ├── api.py        # Main API endpoints
│   ├── modules/      # Core processing modules
│   ├── config/       # Configuration & mappings
│   ├── db/           # Database models
│   └── images/       # Sample lab reports
└── frontend/         # React + Vite UI
    └── src/
        ├── App.jsx   # Main application
        └── main.jsx  # Entry point
```

## ✨ Features

- **OCR Extraction**: Extract text from lab report images
- **Intelligent Normalization**: Canonical test name mapping with 7-step algorithm
- **MongoDB Storage**: Structured, analytics-ready data storage
- **Natural Language Queries**: Ask questions in plain English
- **AI-Powered Parsing**: LLM-based query understanding (Groq)
- **Modern UI**: Beautiful React dashboard with real-time analytics
- **Patient Management**: Track patients and test history
- **Abnormal Detection**: Automatic flagging based on reference ranges

## 🚀 Quick Start

### Prerequisites
- Python 3.9+
- Node.js 18+
- MongoDB running locally

### Backend Setup

1. Navigate to backend:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # Linux/Mac
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment (create `.env` in backend/):
```env
MONGODB_URI=mongodb://localhost:27017
DATABASE_NAME=lab_assistant
GROQ_API_KEY=your_groq_api_key_here
```

5. Start backend server:
```bash
uvicorn api:app --reload --port 8001
```

Backend runs at `http://localhost:8001`

### Frontend Setup

1. Navigate to frontend:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend runs at `http://localhost:3000`

## 📡 API Endpoints

### Core Endpoints
- `GET /health` - Health check
- `POST /api/query` - Natural language query
- `GET /api/stats` - Dashboard statistics
- `GET /api/recent-abnormal?limit=10` - Recent abnormal results
- `GET /api/patients` - List all patients
- `POST /api/ingest` - Ingest lab report data

### API Documentation
- Swagger UI: `http://localhost:8001/docs`
- ReDoc: `http://localhost:8001/redoc`

## 🔧 Tech Stack

### Backend
- **FastAPI** - Modern async Python web framework
- **MongoDB + Motor** - NoSQL database with async driver
- **Groq** - LLM API for query parsing
- **Pydantic** - Data validation

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Recharts** - Data visualization
- **Lucide React** - Icon library

## 📊 Usage Examples

### Natural Language Queries (in UI)
```
"Show patients with low hemoglobin"
"Who has abnormal WBC?"
"Show hemoglobin trend for John Doe"
"List all CBC reports"
```

### CLI Processing (Backend)
```bash
cd backend
python main.py process images/cbc/report1.png
```

## 🗂️ Database Schema

MongoDB collections:
- `lab_tests` - Normalized lab test results
- `queries` - Query logs for analytics

## 🧪 Testing

```bash
cd backend
python test_api.py
python test_query.py
```

## Project Structure

```
spin/
├── main.py                    # CLI entry point
├── api.py                     # FastAPI server
├── requirements.txt           # Dependencies
├── config/
│   ├── __init__.py
│   ├── settings.py           # Configuration
│   └── canonical_tests.py    # Test dictionary & mappings
├── modules/
│   ├── __init__.py
│   ├── ocr_module.py         # OCR extraction
│   ├── normalization_engine.py # Test normalization
│   ├── database.py           # MongoDB layer
│   ├── query_engine.py       # NLP query processing
│   └── response_generator.py # AI response generation
└── images/                   # Lab report images
    └── cbc/                  # Sample CBC reports
```

## Data Flow

```
Image/PDF → OCR Module → Raw JSON → Normalization Engine → Canonical JSON → MongoDB
                                                                              ↓
User Query → Query Parser → Validator → Query Builder → MongoDB → Response Generator → Natural Response
```

## Supported Tests

### CBC (Complete Blood Count)
- Hemoglobin, RBC Count, WBC Count, Platelet Count
- Hematocrit, MCV, MCH, MCHC, RDW
- Neutrophils, Lymphocytes, Monocytes, Eosinophils, Basophils

### Liver Function
- ALT, AST, ALP, GGT
- Bilirubin (Total, Direct, Indirect)
- Albumin, Total Protein

### Kidney Function
- Creatinine, BUN, eGFR
- Uric Acid, Sodium, Potassium, Chloride

### Thyroid
- TSH, T3, T4, Free T3, Free T4

### Lipid Profile
- Total Cholesterol, LDL, HDL, Triglycerides

## License

MIT License
