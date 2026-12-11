@echo off
chcp 65001 >nul
title Deploy to Vercel - HepatoTwin
color 0b

echo =====================================================================
echo           🚀 HepatoTwin - Instant Deploy to Vercel Production
echo             Live URL: https://geadproject.vercel.app
echo =====================================================================
echo.

cd /d "%~dp0"

echo [1/3] Staging changes...
git add -A >nul 2>&1
git commit -m "Auto update: %date% %time%" >nul 2>&1

echo [2/3] Deploying to Vercel Production...
echo Please wait a few seconds...
echo.

call npx vercel --prod --yes

if %ERRORLEVEL% equ 0 (
    echo.
    echo =====================================================================
    echo [SUCCESS] Deployed successfully to Vercel!
    echo Live URL: https://geadproject.vercel.app
    echo =====================================================================
) else (
    echo.
    echo [NOTE] First time login may be required.
    call npx vercel login
    echo Retrying deployment...
    call npx vercel --prod --yes
)

echo.
pause
