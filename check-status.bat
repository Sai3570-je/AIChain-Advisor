@echo off
echo Checking AIChain Advisor Application Status...
echo.

echo Checking Backend (Port 4000)...
powershell -Command "$result = Test-NetConnection -ComputerName localhost -Port 4000 -InformationLevel Quiet -WarningAction SilentlyContinue; if ($result) { Write-Host 'Backend: RUNNING' -ForegroundColor Green } else { Write-Host 'Backend: NOT RUNNING' -ForegroundColor Red }"
echo.

echo Checking Frontend (Port 3000)...
powershell -Command "$result = Test-NetConnection -ComputerName localhost -Port 3000 -InformationLevel Quiet -WarningAction SilentlyContinue; if ($result) { Write-Host 'Frontend: RUNNING' -ForegroundColor Green } else { Write-Host 'Frontend: NOT RUNNING' -ForegroundColor Red }"
echo.

echo.
echo If both services are running:
echo - Backend API: http://localhost:4000
echo - Frontend UI: http://localhost:3000
echo.
pause
