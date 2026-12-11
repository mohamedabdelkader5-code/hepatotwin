@echo off
chcp 65001 >nul
title تحديث ورفع المشروع على Vercel - HepatoTwin
color 0b

echo =====================================================================
echo           🚀 تحديث ورفع التعديلات فوراً على Vercel
echo             رابط الموقع: https://geadproject.vercel.app
echo =====================================================================
echo.

cd /d "%~dp0"

echo [1/3] جارٍ فحص وتجهيز التعديلات المحلية...
git add -A >nul 2>&1
git commit -m "Auto update: %date% %time%" >nul 2>&1

echo [2/3] جارٍ النشر والرفع على Vercel Production...
echo يرجى الانتظار ثوانٍ معدودة...
echo.

call npx vercel --prod --yes

if %ERRORLEVEL% equ 0 (
    echo.
    echo =====================================================================
    echo ✅ تم رفع وتحديث المشروع بنجاح 100%%!
    echo 🌐 رابط الموقع المباشر المحدث: https://geadproject.vercel.app
    echo =====================================================================
) else (
    echo.
    echo ⚠️ حدث خطأ أو مطلوب تسجيل الدخول لـ Vercel لأول مرة.
    echo إذا طُلب منك تسجيل الدخول، اختر Log in with GitHub أو الإيميل.
    echo.
    call npx vercel login
    echo جارٍ إعادة المحاولة بعد التسجيل...
    call npx vercel --prod --yes
)

echo.
echo اضغط أي زر للإغلاق...
pause >nul
