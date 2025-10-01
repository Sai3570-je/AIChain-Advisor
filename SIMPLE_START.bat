@echo off
cls
echo ============================================
echo    AIChain Advisor - Simple Startup
echo ============================================
echo.
echo This will open 3 terminal windows:
echo   1. Blockchain (Hardhat Node)
echo   2. Backend Server (API)
echo   3. Frontend App (Website)
echo.
echo KEEP ALL 3 WINDOWS OPEN while using the app!
echo.
pause

echo.
echo Step 1: Installing dependencies (if needed)...
if not exist "node_modules" npm install --silent
if not exist "backend\node_modules" (
    cd backend
    npm install --silent
    cd ..
)
if not exist "frontend\node_modules" (
    cd frontend
    npm install --silent
    cd ..
)

echo Step 2: Compiling contracts...
call npx hardhat compile --quiet

echo Step 3: Starting Hardhat blockchain...
echo (A new window will open - DON'T CLOSE IT!)
start "1. Hardhat Blockchain" cmd /k "echo Starting Hardhat Node... && echo. && npx hardhat node"

echo.
echo Waiting 10 seconds for blockchain to start...
timeout /t 10 /nobreak

echo.
echo Step 4: Deploying smart contracts...
call npx hardhat run scripts\deploy.ts --network localhost
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Contract deployment failed!
    echo Make sure the Hardhat window is still open.
    echo.
    pause
    exit /b 1
)

call node scripts\postdeploy-write-env.js
echo Contracts deployed successfully!

echo.
echo Step 5: Starting backend server...
echo (A new window will open - DON'T CLOSE IT!)
start "2. Backend API Server" cmd /k "echo Starting Backend on http://localhost:4000 && echo. && cd /d %~dp0backend && npm run dev"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak

echo.
echo Step 6: Starting frontend application...
echo (A new window will open - DON'T CLOSE IT!)
start "3. Frontend Application" cmd /k "echo Starting Frontend on http://localhost:3000 && echo. && cd /d %~dp0frontend && npm run dev"

echo.
echo ============================================
echo    STARTUP COMPLETE!
echo ============================================
echo.
echo Your application is starting up...
echo.
echo In about 30 seconds, open your browser to:
echo.
echo    http://localhost:3000
echo.
echo You should see 3 terminal windows open:
echo   1. Hardhat Blockchain
echo   2. Backend API Server  
echo   3. Frontend Application
echo.
echo IMPORTANT: Keep all 3 windows open!
echo            Close them when you're done.
echo.
echo Waiting 15 seconds, then opening browser...
timeout /t 15 /nobreak
start http://localhost:3000

echo.
echo Browser opened! If it didn't work, manually go to:
echo http://localhost:3000
echo.
echo Press any key to close this window (the app will keep running)...
pause >nul
