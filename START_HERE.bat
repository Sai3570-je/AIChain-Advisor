@echo off
echo ========================================
echo   AIChain Advisor - Easy Startup
echo ========================================
echo.

REM Check Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/5] Checking Node.js... OK
node --version
echo.

REM Install dependencies if needed
echo [2/5] Checking dependencies...
if not exist "node_modules" (
    echo Installing root dependencies...
    call npm install --loglevel=error
)
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    cd backend
    call npm install --loglevel=error
    cd ..
)
if not exist "frontend\node_modules" (
    echo Installing frontend dependencies...
    cd frontend
    call npm install --loglevel=error
    cd ..
)
echo Dependencies OK
echo.

REM Compile contracts
echo [3/5] Compiling smart contracts...
call npx hardhat compile --quiet
echo Contracts compiled
echo.

REM Start Hardhat node
echo [4/5] Starting Hardhat blockchain...
start "Hardhat Node" cmd /k "title Hardhat Blockchain && npx hardhat node"
echo Waiting for blockchain to start...
timeout /t 8 /nobreak >nul

REM Deploy contracts
echo Deploying contracts...
call npx hardhat run scripts\deploy.ts --network localhost
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Contract deployment failed!
    pause
    exit /b 1
)

REM Update frontend .env
call node scripts\postdeploy-write-env.js
echo Contracts deployed successfully
echo.

REM Start backend
echo [5/5] Starting backend server...
start "Backend API" cmd /k "title Backend API (Port 4000) && cd /d %~dp0backend && npm run dev"
echo Waiting for backend to start...
timeout /t 3 /nobreak >nul

REM Start frontend
echo Starting frontend...
start "Frontend App" cmd /k "title Frontend App (Port 3000) && cd /d %~dp0frontend && npm run dev"

echo.
echo ========================================
echo   ALL SERVICES STARTED!
echo ========================================
echo.
echo   Frontend:  http://localhost:3000
echo   Backend:   http://localhost:4000
echo   Blockchain: http://localhost:8545
echo.
echo Three terminal windows have opened:
echo   1. Hardhat Node (blockchain)
echo   2. Backend API (server)
echo   3. Frontend App (web interface)
echo.
echo IMPORTANT: Keep all three windows open!
echo Close them to stop the application.
echo.
echo Opening browser in 5 seconds...
timeout /t 5 /nobreak >nul
start http://localhost:3000
echo.
echo Press any key to close this window...
pause >nul
