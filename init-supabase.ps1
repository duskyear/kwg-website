param(
  [Parameter(Mandatory = $true)]
  [string]$DbPassword
)

$ProjectRef = "crubabjhgejhsuaouosx"
$env:PGCLIENTENCODING = "UTF8"
$ConnectionString =
  "postgresql://postgres:$DbPassword@db.$ProjectRef.supabase.co:5432/postgres?sslmode=require"

Write-Host "Applying schema..."
psql $ConnectionString -f ".\supabase\schema.sql"
if ($LASTEXITCODE -ne 0) {
  Write-Error "Schema import failed."
  exit 1
}

Write-Host "Applying seed..."
psql $ConnectionString -f ".\supabase\seed.sql"
if ($LASTEXITCODE -ne 0) {
  Write-Error "Seed import failed."
  exit 1
}

Write-Host "Supabase initialization completed."
