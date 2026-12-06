# Sets the admin username and password as Worker secrets (never stored in the code).
# Run from the project folder:  .\scripts\set-admin-login.ps1
$ErrorActionPreference = "Stop"

$user = Read-Host "Admin username"
$secure = Read-Host "Admin password" -AsSecureString
$password = [System.Net.NetworkCredential]::new("", $secure).Password
if (-not $user -or -not $password) { throw "Username and password are both required." }

$user | npx wrangler secret put ADMIN_USERNAME
if ($LASTEXITCODE -ne 0) { throw "Could not set ADMIN_USERNAME" }
$password | npx wrangler secret put ADMIN_PASSWORD
if ($LASTEXITCODE -ne 0) { throw "Could not set ADMIN_PASSWORD" }

Write-Host "`nSaved. Now run: npm run cf:deploy" -ForegroundColor Green
