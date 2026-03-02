<#
Simple PowerShell helper to deploy `next-app` to Vercel using the Vercel CLI.
This script is interactive (you will need to log in). It only automates common steps.

Usage (PowerShell):
  ./deploy-vercel.ps1

Notes:
- Install Node.js + npm first.
- You can skip this script and run the commands manually if preferred.
#>

Set-StrictMode -Version Latest
Write-Host "Preparing Vercel deployment for next-app..."

if (-not (Get-Command vercel -ErrorAction SilentlyContinue)) {
  Write-Host "Vercel CLI not found — installing globally via npm (may require admin privileges)..."
  npm install -g vercel
}

Write-Host "Login to Vercel (if needed)..."
vercel login

Write-Host "Linking or creating project in Vercel (follow prompts)..."
vercel --confirm

Write-Host "Deploying to production (this will create/trigger a production deployment)..."
vercel --prod

Write-Host "Done. Open the Vercel dashboard to view build logs and set environment variables (FMP_API_KEY / FINNHUB_API_KEY) if needed." 
