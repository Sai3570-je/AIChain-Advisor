@echo off
echo Restarting AIChain Advisor Application...
echo.

REM Kill existing Node.js processes
echo Stopping existing servers...
taskkill /F /IM node.exe >nul 2>&1
timeout /t 2 /nobreak >nul

echo Servers stopped.
echo.

REM Start the application
call start.bat
