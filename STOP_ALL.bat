@echo off
echo ========================================
echo   Stopping AIChain Advisor Services
echo ========================================
echo.

echo Stopping Node.js processes on ports 3000, 4000, and 8545...

REM Kill processes on port 3000 (Frontend)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    echo Stopping Frontend (PID: %%a)
    taskkill /F /PID %%a >nul 2>&1
)

REM Kill processes on port 4000 (Backend)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :4000 ^| findstr LISTENING') do (
    echo Stopping Backend (PID: %%a)
    taskkill /F /PID %%a >nul 2>&1
)

REM Kill processes on port 8545 (Hardhat)
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8545 ^| findstr LISTENING') do (
    echo Stopping Hardhat Node (PID: %%a)
    taskkill /F /PID %%a >nul 2>&1
)

echo.
echo All services stopped!
echo.
pause
