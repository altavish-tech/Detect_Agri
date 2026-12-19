@echo off
echo ====================================
echo   AgriDetect Vercel Deployment
echo ====================================
echo.

echo Step 1: Checking Vercel CLI...
where vercel >nul 2>&1
if %errorlevel% neq 0 (
    echo Vercel CLI not found. Installing...
    npm install -g vercel
)

echo.
echo Step 2: Building project locally...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed! Please fix errors and try again.
    pause
    exit /b 1
)

echo.
echo Step 3: Deploying to Vercel...
echo.
echo Please follow the prompts:
echo - Login with your Vercel account
echo - Select your scope
echo - Link or create new project
echo.
vercel --prod

echo.
echo ====================================
echo   Deployment Complete!
echo ====================================
echo.
pause
