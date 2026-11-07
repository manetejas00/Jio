#!/usr/bin/env bash
# ==============================================================================
# One-Command Hostinger Production Deployment Script
# Usage: ./deployment/deploy.sh
# ==============================================================================
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Configuration (defaults can be overridden via environment variables or .env)
HOSTINGER_HOST="${HOSTINGER_HOST:-}"
HOSTINGER_USER="${HOSTINGER_USER:-}"
HOSTINGER_PORT="${HOSTINGER_PORT:-22}"
DEPLOY_PATH="${DEPLOY_PATH:-/var/www/thenaturalbites/current}"
PRODUCTION_URL="${PRODUCTION_URL:-https://thenaturalbites.com}"

echo -e "${BLUE}=================================================================${NC}"
echo -e "${BLUE}       HOSTINGER PRODUCTION DEPLOYMENT: thenaturalbites.com      ${NC}"
echo -e "${BLUE}=================================================================${NC}"

# Step 1: Pre-deployment checks
echo -e "\n${YELLOW}[Step 1/6] Running pre-deployment build verification...${NC}"
./deployment/pre-deploy-check.sh

# Step 2: Assemble production deployment package
echo -e "\n${YELLOW}[Step 2/6] Packaging Next.js standalone artifacts...${NC}"
DIST_STAGING="/tmp/thenaturalbites_deploy_staging"
rm -rf "$DIST_STAGING"
mkdir -p "$DIST_STAGING"

echo "→ Copying standalone server..."
cp -R .next/standalone/* "$DIST_STAGING/"

echo "→ Embedding static asset bundles (.next/static)..."
mkdir -p "$DIST_STAGING/.next/static"
cp -R .next/static/* "$DIST_STAGING/.next/static/"

echo "→ Embedding public assets (public/)..."
mkdir -p "$DIST_STAGING/public"
cp -R public/* "$DIST_STAGING/public/"

echo "→ Attaching PM2 ecosystem configuration..."
mkdir -p "$DIST_STAGING/deployment"
cp deployment/ecosystem.config.cjs "$DIST_STAGING/deployment/"

if [ -f ".env.production" ]; then
  echo "→ Attaching production environment (.env.production)..."
  cp .env.production "$DIST_STAGING/.env"
fi

echo -e "✓ Package assembled in staging (${GREEN}${DIST_STAGING}${NC})"

# Step 3: Check SSH & Target Configuration
echo -e "\n${YELLOW}[Step 3/6] Checking Hostinger connection parameters...${NC}"
if [ -z "$HOSTINGER_HOST" ] || [ -z "$HOSTINGER_USER" ]; then
  echo -e "${YELLOW}Notice: HOSTINGER_HOST or HOSTINGER_USER not provided in environment.${NC}"
  echo -e "To execute direct remote transfer, export your credentials or set them:"
  echo -e "  export HOSTINGER_HOST='your-server-ip-or-hostname'"
  echo -e "  export HOSTINGER_USER='root-or-hpanel-user'"
  echo -e "  export HOSTINGER_PORT='22'"
  echo -e "\nArtifacts have been fully built, packaged, and verified locally at:"
  echo -e "  ${GREEN}${DIST_STAGING}${NC}"
  echo -e "You can upload this staging package directly via rsync, SSH, or Hostinger Git/SFTP."
  echo -e "${GREEN}✓ Local deployment build completed successfully!${NC}"
  exit 0
fi

# Step 4: Server Connectivity and Remote Backup
echo -e "\n${YELLOW}[Step 4/6] Connecting to Hostinger (${HOSTINGER_USER}@${HOSTINGER_HOST}:${HOSTINGER_PORT})...${NC}"
ssh -p "$HOSTINGER_PORT" "${HOSTINGER_USER}@${HOSTINGER_HOST}" "mkdir -p ${DEPLOY_PATH} /var/www/thenaturalbites/logs /var/www/thenaturalbites/backups"

echo "→ Creating remote pre-deployment backup..."
ssh -p "$HOSTINGER_PORT" "${HOSTINGER_USER}@${HOSTINGER_HOST}" "if [ -d '${DEPLOY_PATH}/.next' ]; then tar -czf /var/www/thenaturalbites/backups/backup_\$(date +%Y%m%d_%H%M%S).tar.gz -C '${DEPLOY_PATH}' .; fi"

# Step 5: Transfer files via rsync
echo -e "\n${YELLOW}[Step 5/6] Syncing application payload to ${DEPLOY_PATH}...${NC}"
rsync -avz --delete -e "ssh -p ${HOSTINGER_PORT}" "$DIST_STAGING/" "${HOSTINGER_USER}@${HOSTINGER_HOST}:${DEPLOY_PATH}/"

# Step 6: Reload PM2 and run smoke tests
echo -e "\n${YELLOW}[Step 6/6] Reloading application on Hostinger and running health checks...${NC}"
ssh -p "$HOSTINGER_PORT" "${HOSTINGER_USER}@${HOSTINGER_HOST}" "cd ${DEPLOY_PATH} && pm2 reload thenaturalbites || pm2 start deployment/ecosystem.config.cjs"

echo -e "\n→ Running post-deployment health check..."
./deployment/post-deploy-check.sh "$PRODUCTION_URL"

echo -e "${GREEN}=================================================================${NC}"
echo -e "${GREEN}      DEPLOYMENT COMPLETE! SITE IS LIVE AT ${PRODUCTION_URL}     ${NC}"
echo -e "${GREEN}=================================================================${NC}"
