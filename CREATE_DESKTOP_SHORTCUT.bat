@echo off
echo Creating desktop shortcut for AIChain Advisor...

set SCRIPT_DIR=%~dp0
set DESKTOP=%USERPROFILE%\Desktop
set SHORTCUT=%DESKTOP%\AIChain Advisor.lnk

powershell -Command "$WS = New-Object -ComObject WScript.Shell; $SC = $WS.CreateShortcut('%SHORTCUT%'); $SC.TargetPath = '%SCRIPT_DIR%SIMPLE_START.bat'; $SC.WorkingDirectory = '%SCRIPT_DIR%'; $SC.IconLocation = '%SystemRoot%\System32\shell32.dll,43'; $SC.Description = 'Start AIChain Advisor Application'; $SC.Save()"

if exist "%SHORTCUT%" (
    echo.
    echo SUCCESS! Desktop shortcut created!
    echo.
    echo You can now double-click "AIChain Advisor" on your desktop
    echo to start the application.
    echo.
) else (
    echo.
    echo Failed to create shortcut.
    echo Please manually create a shortcut to SIMPLE_START.bat
    echo.
)

pause
