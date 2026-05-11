@echo off
echo Starting Soora Frontend...
npm run dev
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] npm command failed.
    echo Please ensure Node.js and npm are installed.
    pause
)
