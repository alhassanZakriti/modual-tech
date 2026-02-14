# Moduel Tech - Setup Script
# This script helps set up the development environment

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Moduel Tech - Setup Script" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
if (Get-Command node -ErrorAction SilentlyContinue) {
    $nodeVersion = node --version
    Write-Host "✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "✗ Node.js is not installed. Please install Node.js 18.0.0 or higher." -ForegroundColor Red
    Write-Host "  Download from: https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check if npm is installed
Write-Host "Checking npm installation..." -ForegroundColor Yellow
if (Get-Command npm -ErrorAction SilentlyContinue) {
    $npmVersion = npm --version
    Write-Host "✓ npm is installed: v$npmVersion" -ForegroundColor Green
} else {
    Write-Host "✗ npm is not installed." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Installing Dependencies" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

npm install

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Dependencies installed successfully" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Environment Setup" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (Test-Path .env) {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
} else {
    Write-Host "Creating .env file from template..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "✓ .env file created" -ForegroundColor Green
    Write-Host ""
    Write-Host "⚠ IMPORTANT: Please update the DATABASE_URL in .env file" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Database Check" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if PostgreSQL is running (basic check)
Write-Host "Checking PostgreSQL..." -ForegroundColor Yellow
$postgresRunning = $false

try {
    $services = Get-Service -Name "*postgresql*" -ErrorAction SilentlyContinue
    if ($services) {
        $postgresRunning = $true
        Write-Host "✓ PostgreSQL service found" -ForegroundColor Green
    }
} catch {
    # Service not found
}

if (-not $postgresRunning) {
    Write-Host "⚠ PostgreSQL service not detected" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Options:" -ForegroundColor Cyan
    Write-Host "1. Install PostgreSQL locally:" -ForegroundColor White
    Write-Host "   Download from: https://www.postgresql.org/download/" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. Use Docker PostgreSQL:" -ForegroundColor White
    Write-Host "   docker run --name modueltech-postgres \" -ForegroundColor Gray
    Write-Host "     -e POSTGRES_PASSWORD=password \" -ForegroundColor Gray
    Write-Host "     -e POSTGRES_DB=modueltech \" -ForegroundColor Gray
    Write-Host "     -p 5432:5432 \" -ForegroundColor Gray
    Write-Host "     -d postgres:15-alpine" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Use docker-compose:" -ForegroundColor White
    Write-Host "   docker-compose up -d" -ForegroundColor Gray
    Write-Host ""
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Prisma Setup" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ Prisma Client generated" -ForegroundColor Green
} else {
    Write-Host "✗ Failed to generate Prisma Client" -ForegroundColor Red
}

Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "Setup Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Update .env file with your database connection:" -ForegroundColor White
Write-Host "   DATABASE_URL=`"postgresql://user:password@localhost:5432/modueltech`"" -ForegroundColor Gray
Write-Host ""
Write-Host "2. Push database schema:" -ForegroundColor White
Write-Host "   npx prisma db push" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start development server:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open browser:" -ForegroundColor White
Write-Host "   http://localhost:3000" -ForegroundColor Gray
Write-Host ""
Write-Host "For more information, see:" -ForegroundColor Cyan
Write-Host "- README.md (Complete documentation)" -ForegroundColor Gray
Write-Host "- QUICKSTART.md (Quick start guide)" -ForegroundColor Gray
Write-Host "- DEPLOYMENT.md (AWS deployment guide)" -ForegroundColor Gray
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
