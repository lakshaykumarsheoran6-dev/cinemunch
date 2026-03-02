<#
Interactive PowerShell helper to prepare and push `next-app` to a Git remote.
Usage: ./git_push.ps1 -RemoteUrl https://github.com/youruser/finsight-demo.git
If you omit -RemoteUrl the script will prompt you.
#>

param(
  [string]$RemoteUrl
)

Set-StrictMode -Version Latest
Write-Host "Running Git push helper for next-app..."

if (-not (Test-Path ".git")){
  Write-Host "Initializing git repository..."
  git init
} else {
  Write-Host "Using existing git repository." -ForegroundColor Yellow
}

$defaultRemote = 'https://github.com/lakshaykumarsheoran6-dev/cinemunch.git'
if (-not $RemoteUrl){
  $input = Read-Host "Enter Git remote URL (HTTPS) [default: $defaultRemote]. Press Enter to use default or paste your own (leave blank to skip)"
  if ($input -and $input.Trim() -ne ''){
    $RemoteUrl = $input.Trim()
  } else {
    $RemoteUrl = $defaultRemote
  }
}

Write-Host "Staging changes..."
git add .

try{
  git commit -m "chore: add FinSight Next.js app" -q
  Write-Host "Committed changes." -ForegroundColor Green
} catch {
  Write-Host "No changes to commit or commit failed (continuing)." -ForegroundColor Yellow
}

git branch -M main 2>$null

if ($RemoteUrl){
  $existing = git remote
  if ($existing -match 'origin'){
    Write-Host "Removing existing origin..."
    git remote remove origin
  }
  Write-Host "Adding remote origin -> $RemoteUrl"
  git remote add origin $RemoteUrl
}

Write-Host "Pushing to origin main (you may be prompted for credentials)..."
git push -u origin main

Write-Host "Done. If push failed, verify the remote URL and your GitHub PAT credentials." -ForegroundColor Cyan
