#!/usr/bin/env bash
# ==============================================================================
# Lightweight Production Uptime & Health Check
# Suitable for cron execution or external monitoring probes.
# ==============================================================================
set -euo pipefail

TARGET_URL="${1:-https://thenaturalbites.com}"
EXPECTED_STATUS="${2:-200}"

STATUS=$(curl -s -o /dev/null -w "%{http_code}" -L "$TARGET_URL" || echo "000")

if [ "$STATUS" -eq "$EXPECTED_STATUS" ]; then
  echo "OK: $TARGET_URL responded with HTTP $STATUS"
  exit 0
else
  echo "CRITICAL: $TARGET_URL returned HTTP $STATUS (expected $EXPECTED_STATUS)" >&2
  exit 1
fi
