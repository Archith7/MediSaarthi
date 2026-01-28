#!/bin/bash
# LabAssist Startup Script for Linux/Mac

echo "========================================"
echo " LabAssist - Starting Services"
echo "========================================"
echo ""

# Check if MongoDB is running
echo "[1/4] Checking MongoDB..."
if pgrep -x "mongod" > /dev/null; then
    echo "MongoDB is running ✓"
else
    echo "WARNING: MongoDB is not running. Please start MongoDB first!"
    echo "Run: mongod"
    exit 1
fi

# Start Backend
echo ""
echo "[2/4] Starting Backend API..."
cd backend
source venv/bin/activate
uvicorn api:app --reload --port 8001 &
BACKEND_PID=$!
cd ..
sleep 3

# Start Frontend
echo ""
echo "[3/4] Starting Frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..
sleep 3

echo ""
echo "[4/4] Done!"
echo ""
echo "========================================"
echo " Services Started Successfully"
echo "========================================"
echo ""
echo "Backend:  http://localhost:8001"
echo "Frontend: http://localhost:3000"
echo "API Docs: http://localhost:8001/docs"
echo ""
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo ""
echo "To stop services, run: kill $BACKEND_PID $FRONTEND_PID"
echo ""
