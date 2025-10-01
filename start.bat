@echo off
setlocal enabledelayedexpansion

echo Starting AIChain Advisor Application...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo Node.js is not installed. Please install Node.js v18+ first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js version:
node --version
echo.

REM Stabilize npm network usage (helps avoid ECONNRESET)
call npm config set registry https://registry.npmjs.org/ >nul
call npm config set fund false >nul
call npm config set audit false >nul

REM Prepare a reusable install command and retry settings
set "NPM_INSTALL_CMD=npm install --no-fund --no-audit --progress=false"
set "MAX_RETRIES=2"

REM Install backend dependencies if needed
if not exist "backend\node_modules" (
    echo Installing backend dependencies...
    pushd backend
    %NPM_INSTALL_CMD%
    if %ERRORLEVEL% NEQ 0 (
        echo Backend install failed. Retrying...
        for /l %%i in (1,1,%MAX_RETRIES%) do (
            timeout /t 2 /nobreak >nul
            %NPM_INSTALL_CMD%
            if !ERRORLEVEL! EQU 0 goto :backend_done
        )
        echo Backend dependencies failed to install. See errors above.
        popd
        pause
        exit /b 1
    )
:backend_done
    popd
    echo Backend dependencies installed
    echo.
)

REM Install root (contracts suite) dependencies
if not exist "node_modules" (
    echo Installing root (contracts suite) dependencies...
    %NPM_INSTALL_CMD%
    if %ERRORLEVEL% NEQ 0 (
        echo Root install failed. Retrying...
        for /l %%i in (1,1,%MAX_RETRIES%) do (
            timeout /t 2 /nobreak >nul
            %NPM_INSTALL_CMD%
            if !ERRORLEVEL! EQU 0 goto :root_done
        )
        echo Root dependencies failed to install. See errors above.
        pause
        exit /b 1
    )
)
:root_done

REM Ensure frontend dependencies and critical dev plugins are present
echo Ensuring frontend dependencies...
pushd frontend

if not exist "node_modules" (
    echo Installing frontend dependencies...
    %NPM_INSTALL_CMD%
    if %ERRORLEVEL% NEQ 0 (
        echo Frontend install failed. Retrying...
        for /l %%i in (1,1,%MAX_RETRIES%) do (
            timeout /t 2 /nobreak >nul
            %NPM_INSTALL_CMD%
            if !ERRORLEVEL! EQU 0 goto :frontend_postinstall
        )
        echo Frontend dependencies failed to install. See errors above.
        popd
        pause
        exit /b 1
    )
)

:frontend_postinstall
REM Ensure @vitejs/plugin-react is installed (Vite config requires it)
if not exist "node_modules\@vitejs\plugin-react\package.json" (
    echo Adding missing dev dependency: @vitejs/plugin-react
    npm install -D @vitejs/plugin-react --no-fund --no-audit --progress=false
    if %ERRORLEVEL% NEQ 0 (
        echo Failed to install @vitejs/plugin-react. Aborting.
        popd
        pause
        exit /b 1
    )
)

popd
echo Frontend dependencies installed
echo.

echo Starting Hardhat node...
start "AIChain Hardhat" cmd /k "cd /d %~dp0 && npx hardhat node"

echo Deploying contracts to localhost...
cmd /c "cd /d %~dp0 && npx hardhat run scripts\deploy.ts --network localhost"
if %ERRORLEVEL% NEQ 0 (
    echo Contract deployment failed.
    pause
    exit /b 1
)

REM Patch frontend .env with deployed adapter address
node scripts\postdeploy-write-env.js
if %ERRORLEVEL% NEQ 0 (
    echo Failed to update frontend .env with deployed addresses.
    pause
    exit /b 1
)

echo Starting backend server...
start "AIChain Backend" cmd /k "cd /d %~dp0backend && npm run dev"

timeout /t 5 /nobreak >nul

echo Starting frontend server...
start "AIChain Frontend" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo Application is starting!
echo.
echo Backend running on: http://localhost:4000
echo Frontend running on: http://localhost:3000
echo.
echo Close the terminal windows to stop the servers
echo.
pause
endlocal
