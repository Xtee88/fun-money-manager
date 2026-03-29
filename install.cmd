@echo off
setlocal EnableDelayedExpansion

echo.
echo  ==========================================
echo   fun-money-manager - Install Script
echo  ==========================================
echo.

:: Check for Node.js
where node >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo.
    echo Please install Node.js from https://nodejs.org/
    echo Or use nvm-windows: https://github.com/coreybutler/nvm-windows
    echo.
    exit /b 1
)

:: Check Node.js version
for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo [OK] Node.js found: %NODE_VERSION%

:: Check for npm
where npm >nul 2>&1
if %ERRORLEVEL% neq 0 (
    echo [ERROR] npm is not installed or not in PATH.
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo [OK] npm found: %NPM_VERSION%
echo.

:: Install dependencies
echo Installing dependencies...
echo.
npm install
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Dependency installation failed.
    exit /b 1
)

echo.
echo  ==========================================
echo   Installation complete!
echo  ==========================================
echo.
echo To start the development server, run:
echo.
echo   npm run dev
echo.
echo The app will be available at http://localhost:8080
echo.

endlocal
