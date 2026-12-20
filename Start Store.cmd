@echo off
setlocal
cd /d "%~dp0"
if not exist "node_modules\.bin\wrangler.cmd" (
  call npm ci --registry=https://registry.npmjs.org
  if errorlevel 1 goto failed
)
call npm run dev
if not errorlevel 1 exit /b
:failed
echo Could not start the store. Check that Node.js 24 is installed.
pause
