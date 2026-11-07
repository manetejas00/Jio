#!/usr/bin/env bash
# ==============================================================================
# Post-Deployment Verification & Smoke Test Script
# ==============================================================================
set -euo pipefail

TARGET_DOMAIN="${1:-https://thenaturalbites.com}"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}=================================================================${NC}"
echo -e "${BLUE}   POST-DEPLOYMENT SMOKE TESTS: ${TARGET_DOMAIN}                  ${NC}"
echo -e "${BLUE}=================================================================${NC}"

ENDPOINTS=(
  "/"
  "/about"
  "/services"
  "/work"
  "/detail"
  "/contact"
  "/process"
  "/privacy"
  "/robots.txt"
  "/sitemap.xml"
)

FAILED=0

for ENDPOINT in "${ENDPOINTS[@]}"; do
  URL="${TARGET_DOMAIN}${ENDPOINT}"
  echo -n "Checking ${URL} ... "
  
  HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" -L "$URL" || echo "FAIL")
  RESPONSE_TIME=$(curl -s -o /dev/null -w "%{time_total}" -L "$URL" || echo "0")
  
  if [ "$HTTP_STATUS" -eq 200 ]; then
    echo -e "${GREEN}200 OK${NC} (${RESPONSE_TIME}s)"
  else
    echo -e "${RED}FAILED (${HTTP_STATUS})${NC}"
    FAILED=$((FAILED + 1))
  fi
done

echo -e "\n→ Checking SSL Certificate for ${TARGET_DOMAIN}..."
if curl -sI "$TARGET_DOMAIN" | grep -qi "HTTP/"; then
  echo -e "✓ HTTPS connection: ${GREEN}VALID${NC}"
else
  echo -e "${RED}ERROR: SSL or HTTPS connection failed!${NC}"
  FAILED=$((FAILED + 1))
fi

echo -e "\n→ Checking Security Headers..."
HEADERS=$(curl -sI "$TARGET_DOMAIN")
for HEADER in "x-frame-options" "x-content-type-options" "strict-transport-security"; do
  if echo "$HEADERS" | grep -qi "$HEADER"; then
    echo -e "✓ Header ${HEADER}: ${GREEN}PRESENT${NC}"
  else
    echo -e "${YELLOW}! Header ${HEADER}: NOT FOUND (Verify Nginx/Next config)${NC}"
  fi
done

echo -e "================================================================="
if [ "$FAILED" -eq 0 ]; then
  echo -e "${GREEN}✓ ALL POST-DEPLOYMENT CHECKS PASSED! SITE IS HEALTHY!${NC}"
  exit 0
else
  echo -e "${RED}✗ ${FAILED} CHECKS FAILED! INVESTIGATE IMMEDIATELY.${NC}"
  exit 1
fi
