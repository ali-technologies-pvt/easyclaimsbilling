# One-command Cloudflare deploy for Easyclaims Billing (Windows PowerShell).
# Run from the project folder:  powershell -ExecutionPolicy Bypass -File scripts\deploy.ps1
# You must be logged in first: npx wrangler login
$ErrorActionPreference = "Stop"
$dbName = "easyclaims-billing-db"
$placeholder = "00000000-0000-0000-0000-000000000000"

function Step($text) { Write-Host "`n== $text" -ForegroundColor Cyan }

Step "1/7 Checking Cloudflare login"
npx wrangler whoami
if ($LASTEXITCODE -ne 0) { throw "Not logged in. Run: npx wrangler login" }

Step "2/7 Installing packages"
npm install
if ($LASTEXITCODE -ne 0) { throw "npm install failed" }

Step "3/7 Database ($dbName)"
$cfg = Get-Content wrangler.jsonc -Raw
if ($cfg -match $placeholder) {
  # Native stderr must not stop the script (Windows PowerShell 5.1 treats it as an error).
  $ErrorActionPreference = "Continue"
  $id = $null
  # 1) Look for an existing database first.
  try {
    $list = (npx wrangler d1 list --json 2>$null | Out-String) | ConvertFrom-Json
    $found = $list | Where-Object { $_.name -eq $dbName }
    if ($found) { $id = $found.uuid }
  } catch { }
  # 2) Not found: create it.
  if (-not $id) {
    $out = (npx wrangler d1 create $dbName 2>&1 | Out-String)
    Write-Host $out
    if ($out -match '([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})') { $id = $Matches[1] }
  }
  $ErrorActionPreference = "Stop"
  if (-not $id) { $id = Read-Host "Paste the database_id (Cloudflare dashboard > D1 > $dbName)" }
  $cfg = $cfg -replace $placeholder, $id
  Set-Content wrangler.jsonc $cfg -NoNewline
  Write-Host "Saved database_id to wrangler.jsonc ($id)"
} else {
  Write-Host "wrangler.jsonc already has a database_id."
}

Step "4/7 Site settings (.env.local)"
if (-not (Test-Path .env.local)) {
  $url = Read-Host "Site address, for example https://www.yourdomain.com (leave empty to use the free workers.dev address later)"
  if (-not $url) { $url = "https://easyclaims-billing.workers.dev" }
  $site = Read-Host "Turnstile SITE key (public, from Cloudflare > Turnstile). Leave empty to skip for now"
  "NEXT_PUBLIC_SITE_URL=$url`nNEXT_PUBLIC_TURNSTILE_SITE_KEY=$site" | Set-Content .env.local
  Write-Host "Saved .env.local"
} else {
  Write-Host ".env.local already exists, keeping it."
}

Step "5/7 Creating tables on Cloudflare"
npx wrangler d1 migrations apply $dbName --remote
if ($LASTEXITCODE -ne 0) { throw "Migrations failed" }

Step "6/7 Building and deploying"
npm run cf:deploy
if ($LASTEXITCODE -ne 0) { throw "Deploy failed" }

Step "7/7 Secrets (type or paste each value when asked; press Enter on a blank value to skip)"
foreach ($name in @("TURNSTILE_SECRET_KEY", "RESEND_API_KEY", "EMAIL_FROM", "NOTIFY_EMAIL_TO")) {
  $answer = Read-Host "Set $name now? (y/n)"
  if ($answer -eq "y") { npx wrangler secret put $name }
}

Write-Host "`nDone. Open the URL printed by the deploy step above." -ForegroundColor Green
Write-Host "Forms need TURNSTILE_SECRET_KEY set in production, then send one test message."
