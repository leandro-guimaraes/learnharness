@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instale o Node.js 26 x64 e execute este arquivo novamente.
  echo https://nodejs.org/
  pause
  exit /b 1
)
call npm ci
if errorlevel 1 goto erro
call npm run plugins:setup
if errorlevel 1 goto erro
call npm run desktop:dist:win
if errorlevel 1 goto erro
start "" "%~dp0dist"
echo Instalador gerado com sucesso na pasta dist.
pause
exit /b 0
:erro
echo Nao foi possivel gerar o instalador. Consulte a mensagem acima.
pause
exit /b 1
