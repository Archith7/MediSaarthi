@echo off
REM LabAssist Startup Script for Windows

echo ========================================
echo  LabAssist - Starting Services
echo ========================================
echo.

REM Check if MongoDB is running
echo [1/4] Checking MongoDB...
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if "%ERRORLEVEL%"=="0" (
    echo MongoDB is running ✓
) else (
    echo WARNING: MongoDB is not running. Please start MongoDB first!
    echo Run: mongod
    pause
    exit /b 1
)

REM Start Backend
echo.
echo [2/4] Starting Backend API...
cd backend
start "LabAssist Backend" cmd /k "venv\Scripts\activate && uvicorn api:app --reload --port 8001"
cd ..
timeout /t 3 /nobreak > NUL

REM Start Frontend
echo.
echo [3/4] Starting Frontend...
cd frontend
start "LabAssist Frontend" cmd /k "npm run dev"
cd ..
timeout /t 3 /nobreak > NUL

echo.
echo [4/4] Done!
echo.
echo ========================================
echo  Services Started Successfully
echo ========================================
echo.
echo Backend:  http://localhost:8001
echo Frontend: http://localhost:3000
echo API Docs: http://localhost:8001/docs
echo.
echo Press any key to exit...
pause > NUL
