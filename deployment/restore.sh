#!/usr/bin/env bash
# ==============================================================================
# Hostinger Production Rollback / Restore Script
# Restores an application state from a timestamped backup.
# ==============================================================================
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-/var/www/thenaturalbites/backups}"
APP_DIR="${APP_DIR:-/var/www/thenaturalbites/current}"
RESTORE_FILE="${1:-}"

if [ -z "$RESTORE_FILE" ]; then
  echo "Available backups in ${BACKUP_DIR}:"
  ls -lh "${BACKUP_DIR}"/backup_*.tar.gz 2>/dev/null || { echo "No backups found."; exit 1; }
  
  LATEST_BACKUP=$(ls -t "${BACKUP_DIR}"/backup_*.tar.gz 2>/dev/null | head -n 1)
  if [ -z "$LATEST_BACKUP" ]; then
    echo "ERROR: No backup archives available to restore."
    exit 1
  fi
  RESTORE_FILE="$LATEST_BACKUP"
  echo "No specific file passed. Defaulting to latest backup: ${RESTORE_FILE}"
fi

if [ ! -f "$RESTORE_FILE" ]; then
  echo "ERROR: Backup file $RESTORE_FILE not found!"
  exit 1
fi

echo "→ Restoring from ${RESTORE_FILE} into ${APP_DIR}..."
mkdir -p "${APP_DIR}"
tar -xzf "${RESTORE_FILE}" -C "${APP_DIR}"

echo "→ Reloading PM2 process..."
if command -v pm2 >/dev/null 2>&1; then
  pm2 reload thenaturalbites || pm2 start /var/www/thenaturalbites/current/deployment/ecosystem.config.cjs
fi

echo "✓ Restore completed successfully!"
