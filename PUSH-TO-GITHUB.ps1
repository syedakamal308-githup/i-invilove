$ErrorActionPreference = "Stop"
$repoUrl = "https://github.com/syedakamal308-githup/invilove1.git"
$publishDir = Join-Path (Split-Path -Parent $PSScriptRoot) "invilove1-publish"

Write-Host "InviLove GitHub publisher" -ForegroundColor Cyan
if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
  throw "Git is not installed. Install Git for Windows: https://git-scm.com/download/win"
}
if (Test-Path (Join-Path $publishDir ".git")) {
  git -C $publishDir pull --rebase origin main
  if ($LASTEXITCODE -ne 0) { throw "Could not update the existing publish folder." }
} elseif (Test-Path $publishDir) {
  throw "Folder exists but is not a Git repository: $publishDir"
} else {
  git clone $repoUrl $publishDir
  if ($LASTEXITCODE -ne 0) { throw "Clone failed. Check internet and GitHub access." }
}
Get-ChildItem -LiteralPath $PSScriptRoot -Force | Where-Object {
  $_.Name -notin @(".git", ".env", "node_modules", "PUSH-TO-GITHUB.ps1")
} | ForEach-Object {
  Copy-Item -LiteralPath $_.FullName -Destination $publishDir -Recurse -Force
}
git -C $publishDir add -A
if ($LASTEXITCODE -ne 0) { throw "git add failed." }
git -C $publishDir diff --cached --quiet
if ($LASTEXITCODE -ne 0) {
  git -C $publishDir commit -m "Update InviLove digital invitation designer"
  if ($LASTEXITCODE -ne 0) { throw "Commit failed. Configure git user.name and user.email." }
}
git -C $publishDir push origin HEAD:main
if ($LASTEXITCODE -ne 0) { throw "Push failed. Check GitHub permission and default branch." }
Write-Host "SUCCESS: pushed to GitHub. Cloudflare Pages should deploy automatically." -ForegroundColor Green
Write-Host "https://github.com/syedakamal308-githup/invilove1"
