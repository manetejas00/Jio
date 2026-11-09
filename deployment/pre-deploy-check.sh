#!/usr/bin/env bash
# ==============================================================================
# Pre-Deployment Health & Build Verification Script
# ==============================================================================
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}=================================================================${NC}"
echo -e "${BLUE}        RUNNING PRE-DEPLOYMENT HEALTH & BUILD CHECKS            ${NC}"
echo -e "${BLUE}=================================================================${NC}"

# 1. Verify Node.js version
NODE_VERSION=$(node -v)
echo -e "✓ Node.js version: ${GREEN}${NODE_VERSION}${NC}"
NODE_MAJOR=$(node -v | cut -d'.' -f1 | tr -d 'v')
if [ "$NODE_MAJOR" -lt 24 ]; then
  echo -e "${RED}ERROR: Node.js 24+ is required. Found: ${NODE_VERSION}${NC}"
  exit 1
fi

# 2. Required lint check
npm run lint
npm test

# Check TypeScript compilation
echo -e "→ Checking TypeScript types..."
if npx tsc --noEmit; then
  echo -e "✓ TypeScript type check: ${GREEN}PASSED${NC}"
else
  echo -e "${RED}ERROR: TypeScript type check failed!${NC}"
  exit 1
fi

# 3. Check Next.js build
echo -e "→ Running Next.js production build..."
if npm run build; then
  echo -e "✓ Production build: ${GREEN}SUCCESSFUL${NC}"
else
  echo -e "${RED}ERROR: Build failed!${NC}"
  exit 1
fi

# 4. Verify standalone output
if [ -f ".next/standalone/server.js" ]; then
  echo -e "✓ Standalone entrypoint (.next/standalone/server.js): ${GREEN}PRESENT${NC}"
else
  echo -e "${RED}ERROR: .next/standalone/server.js was not generated. Check next.config.mjs.${NC}"
  exit 1
fi

# 5. Verify static assets existence
if [ -d ".next/static" ] && [ -d "public" ]; then
  echo -e "✓ Static asset bundles: ${GREEN}PRESENT${NC}"
else
  echo -e "${RED}ERROR: .next/static or public directory missing!${NC}"
  exit 1
fi

echo -e "${GREEN}=================================================================${NC}"
echo -e "${GREEN}  ALL PRE-DEPLOYMENT CHECKS PASSED — READY FOR DEPLOYMENT!       ${NC}"
echo -e "${GREEN}=================================================================${NC}"
exit 0
