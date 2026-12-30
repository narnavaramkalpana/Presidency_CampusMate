@echo off
title Push Project to GitHub - Presidency_CampusMate
color 0b
echo ============================================================
echo   Presidency College FAQ Chatbot - Push to GitHub
echo   Repository: https://github.com/narnavaramkalpana/Presidency_CampusMate
echo ============================================================
echo.
echo Pushing your code and automated GitHub Pages workflow...
echo.
git remote remove origin 2>nul
git remote add origin https://github.com/narnavaramkalpana/Presidency_CampusMate.git
git branch -M main

echo Running: git push -u origin main
echo (If a GitHub sign-in window appears, click 'Sign in with your browser')
echo.
git push -u origin main

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ============================================================
    echo [SUCCESS] Your project has been pushed to GitHub!
    echo ============================================================
    echo The GitHub Action is now building and deploying your website!
    echo.
    echo Check live status at:
    echo https://github.com/narnavaramkalpana/Presidency_CampusMate/actions
    echo.
    echo Your site will be live in 1-2 minutes at:
    echo https://narnavaramkalpana.github.io/Presidency_CampusMate/
    echo ============================================================
) else (
    echo.
    echo [ERROR] Git push encountered an issue.
    echo Please make sure you are signed into GitHub.
)

pause
