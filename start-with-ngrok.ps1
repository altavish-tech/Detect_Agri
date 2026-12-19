#!/usr/bin/env pwsh
# Quick start script for testing deployed frontend with local backend

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "🌾 AgriDetect - Quick Start with Ngrok" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Green

# Check if ngrok is installed
if (!(Get-Command ngrok -ErrorAction SilentlyContinue)) {
    Write-Host "❌ Ngrok is not installed!" -ForegroundColor Red
    Write-Host "`nInstall options:" -ForegroundColor Yellow
    Write-Host "  1. Download from: https://ngrok.com/download" -ForegroundColor Cyan
    Write-Host "  2. Or install via Chocolatey: choco install ngrok" -ForegroundColor Cyan
    Write-Host ""
    exit 1
}

Write-Host "✅ Ngrok found!`n" -ForegroundColor Green

# Start backend in background
Write-Host "🚀 Starting backend server..." -ForegroundColor Cyan
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; npm start" -WindowStyle Normal

Write-Host "⏳ Waiting for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Start ngrok
Write-Host "`n🌐 Starting Ngrok tunnel..." -ForegroundColor Cyan
Write-Host "⚡ Exposing localhost:5000 to the internet...`n" -ForegroundColor Yellow

Start-Process powershell -ArgumentList "-NoExit", "-Command", "ngrok http 5000" -WindowStyle Normal

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "1. Copy the HTTPS URL from the Ngrok window" -ForegroundColor White
Write-Host "   (looks like: https://abc123.ngrok-free.app)" -ForegroundColor Cyan
Write-Host ""
Write-Host "2. Add '/api' to the end:" -ForegroundColor White
Write-Host "   https://abc123.ngrok-free.app/api" -ForegroundColor Cyan
Write-Host ""
Write-Host "3. Update Vercel Environment Variable:" -ForegroundColor White
Write-Host "   - Go to: Vercel Dashboard → Your Project" -ForegroundColor Gray
Write-Host "   - Settings → Environment Variables" -ForegroundColor Gray
Write-Host "   - Add: VITE_API_URL = https://abc123.ngrok-free.app/api" -ForegroundColor Cyan
Write-Host "   - Save and Redeploy" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Test your login at:" -ForegroundColor White
Write-Host "   https://agri-detect-git-agridetect-update-nex-gen-x-vercel.app" -ForegroundColor Cyan
Write-Host ""
Write-Host "========================================`n" -ForegroundColor Green

Write-Host "Press any key to close this window (backend and ngrok will keep running)..." -ForegroundColor DarkGray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
