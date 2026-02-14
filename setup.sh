#!/bin/bash

# Moduel Tech - Setup Script (macOS/Linux)
# This script helps set up the development environment

echo "====================================="
echo "Moduel Tech - Setup Script"
echo "====================================="
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check if Node.js is installed
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js is installed: $NODE_VERSION${NC}"
else
    echo -e "${RED}✗ Node.js is not installed. Please install Node.js 18.0.0 or higher.${NC}"
    echo -e "${YELLOW}  Download from: https://nodejs.org/${NC}"
    exit 1
fi

# Check if npm is installed
echo -e "${YELLOW}Checking npm installation...${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm is installed: v$NPM_VERSION${NC}"
else
    echo -e "${RED}✗ npm is not installed.${NC}"
    exit 1
fi

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${CYAN}Installing Dependencies${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

npm install

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Dependencies installed successfully${NC}"
else
    echo -e "${RED}✗ Failed to install dependencies${NC}"
    exit 1
fi

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${CYAN}Environment Setup${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

# Check if .env exists
if [ -f .env ]; then
    echo -e "${GREEN}✓ .env file already exists${NC}"
else
    echo -e "${YELLOW}Creating .env file from template...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
    echo ""
    echo -e "${YELLOW}⚠ IMPORTANT: Please update the DATABASE_URL in .env file${NC}"
fi

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${CYAN}Database Check${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

# Check if PostgreSQL is running
echo -e "${YELLOW}Checking PostgreSQL...${NC}"
if command -v psql &> /dev/null; then
    echo -e "${GREEN}✓ PostgreSQL is installed${NC}"
else
    echo -e "${YELLOW}⚠ PostgreSQL not detected${NC}"
    echo ""
    echo -e "${CYAN}Options:${NC}"
    echo -e "${NC}1. Install PostgreSQL:${NC}"
    echo -e "   macOS: brew install postgresql"
    echo -e "   Ubuntu: sudo apt-get install postgresql"
    echo ""
    echo -e "${NC}2. Use Docker PostgreSQL:${NC}"
    echo -e "   docker run --name modueltech-postgres \\"
    echo -e "     -e POSTGRES_PASSWORD=password \\"
    echo -e "     -e POSTGRES_DB=modueltech \\"
    echo -e "     -p 5432:5432 \\"
    echo -e "     -d postgres:15-alpine"
    echo ""
    echo -e "${NC}3. Use docker-compose:${NC}"
    echo -e "   docker-compose up -d"
    echo ""
fi

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${CYAN}Prisma Setup${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

echo -e "${YELLOW}Generating Prisma Client...${NC}"
npx prisma generate

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Prisma Client generated${NC}"
else
    echo -e "${RED}✗ Failed to generate Prisma Client${NC}"
fi

echo ""
echo -e "${CYAN}=====================================${NC}"
echo -e "${GREEN}Setup Complete!${NC}"
echo -e "${CYAN}=====================================${NC}"
echo ""

echo -e "${CYAN}Next Steps:${NC}"
echo ""
echo -e "${NC}1. Update .env file with your database connection:${NC}"
echo -e "   DATABASE_URL=\"postgresql://user:password@localhost:5432/modueltech\""
echo ""
echo -e "${NC}2. Push database schema:${NC}"
echo -e "   npx prisma db push"
echo ""
echo -e "${NC}3. Start development server:${NC}"
echo -e "   npm run dev"
echo ""
echo -e "${NC}4. Open browser:${NC}"
echo -e "   http://localhost:3000"
echo ""
echo -e "${CYAN}For more information, see:${NC}"
echo "- README.md (Complete documentation)"
echo "- QUICKSTART.md (Quick start guide)"
echo "- DEPLOYMENT.md (AWS deployment guide)"
echo ""
echo -e "${GREEN}Happy coding! 🚀${NC}"
