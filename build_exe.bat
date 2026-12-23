@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

echo [1/3] Установка инструментов сборки...
py -m pip install --upgrade pip
if errorlevel 1 goto error
py -m pip install -r requirements.txt
if errorlevel 1 goto error

echo [2/3] Сборка Windows-приложения...
py -m PyInstaller --noconfirm --clean --onefile --windowed --name "PUBG_SECRET_ROOM" ^
  --add-data "index.html;." ^
  --add-data "style.css;." ^
  --add-data "script.js;." ^
  --add-data "data.json;." ^
  app.py
if errorlevel 1 goto error

echo [3/3] Готово!
echo Файл приложения: dist\PUBG_SECRET_ROOM.exe
pause
exit /b 0

:error
echo.
echo Ошибка сборки. Проверьте, установлен ли Python и доступен ли интернет.
pause
exit /b 1
