@echo off
echo Starting Login System - Assignment 4
echo ===================================
echo.
echo Installing dependencies...
npm install
echo.
echo Installing client dependencies...
npm run install-client
echo.
echo Starting the application...
echo Frontend will be available at: http://localhost:3000
echo Backend will be available at: http://localhost:5000
echo.
echo Press Ctrl+C to stop the application
echo.
npm run dev
pause
