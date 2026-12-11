@echo off
title HepatoTwin - Patient Mobile App (iPhone View)
chcp 65001 >nul

echo ========================================================
echo   جارٍ تشغيل تطبيق المريض في نافذة مستقلة كـ iPhone...
echo ========================================================

set "FILE_PATH=%~dp0patient_app.html"

if exist "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" (
    start "" "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --app="file:///%FILE_PATH%" --window-size=440,950
    goto finish
)

if exist "C:\Program Files\Google\Chrome\Application\chrome.exe" (
    start "" "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="file:///%FILE_PATH%" --window-size=440,950
    goto finish
)

start "" "%FILE_PATH%"

:finish
exit
