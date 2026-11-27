# One-time setup for the admin app (/admin) on Cloudflare (Windows PowerShell).
# Run from the project folder:  powershell -ExecutionPolicy Bypass -File scripts\setup-admin.ps1
# You must be logged in first: npx wrangler login
$ErrorActionPreference = "Stop"
$dbName = "easyclaims-billing-db"

function Step($text) { Write-Host "`n== $text" -ForegroundColor Cyan }

# Sends a value to `wrangler secret put` without ever showing it on screen.
function Set-WorkerSecret($name, $value) {
  $ErrorActionPreference = "Continue"
  $value | npx wrangler secret put $name 2>&1 | Out-Null
  $code = $LASTEXITCODE
  $ErrorActionPreference = "Stop"
  if ($code -ne 0) { throw "Could not set $name" }
  Write-Host "Saved $name"
}

Step "1/5 Checking Cloudflare login"
npx wrangler whoami
if ($LASTEXITCODE -ne 0) { throw "Not logged in. Run: npx wrangler login" }

Step "2/5 Updating the database (new tables for leads, visitors and alerts)"
npx wrangler d1 migrations apply $dbName --remote
if ($LASTEXITCODE -ne 0) { throw "Migrations failed" }

Step "3/5 Phone alert keys"
$ErrorActionPreference = "Continue"
$existing = (npx wrangler secret list 2>$null | Out-String)
$ErrorActionPreference = "Stop"
if ($existing -match "VAPID_PRIVATE_KEY") {
  Write-Host "Alert keys already exist, keeping them (changing them would switch off alerts on every phone)."
} else {
  $keys = node scripts/generate-vapid.mjs | ConvertFrom-Json
  Set-WorkerSecret "VAPID_PUBLIC_KEY" $keys.publicKey
  Set-WorkerSecret "VAPID_PRIVATE_KEY" $keys.privateKey
  $contact = Read-Host "Email address for alert contact, for example you@yourdomain.com"
  if (-not $contact) { $contact = "admin@example.com" }
  Set-WorkerSecret "VAPID_SUBJECT" "mailto:$contact"
}

Step "4/5 Sign-in protection (Cloudflare Access)"
Write-Host "Create the Access application first (see README, 'Admin app'). Press Enter to skip a value you do not have yet."
$team = Read-Host "Team domain, for example yourteam.cloudflareaccess.com"
if ($team) { Set-WorkerSecret "ACCESS_TEAM_DOMAIN" $team.Trim() }
$aud = Read-Host "Application Audience (AUD) tag"
if ($aud) { Set-WorkerSecret "ACCESS_AUD" $aud.Trim() }

Step "5/5 Building and deploying"
npm run cf:deploy
if ($LASTEXITCODE -ne 0) { throw "Deploy failed" }

Write-Host "`nDone. Open /admin on your site, sign in, then go to Settings to install the app and turn on alerts." -ForegroundColor Green
if (-not ($team -and $aud)) { Write-Host "Note: /admin stays closed until the team domain and AUD tag are set. Run this script again when you have them." -ForegroundColor Yellow }
