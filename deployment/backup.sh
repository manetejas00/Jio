#!/usr/bin/env bash
# ==============================================================================
# Hostinger Production Backup Script
# Creates timestamped archives of application, configs, and uploads.
# ==============================================================================
set -euo pipefail

BACKUP_DIR="${BACKUP_DIR:-/var/www/thenaturalbites/backups}"
APP_DIR="${APP_DIR:-/var/www/thenaturalbites/current}"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
ARCHIVE_NAME="backup_${TIMESTAMP}.tar.gz"

echo "→ Creating backup directory at ${BACKUP_DIR}..."
mkdir -p "${BACKUP_DIR}"

if [ ! -d "${APP_DIR}" ]; then
  echo "WARNING: Application directory ${APP_DIR} does not exist yet. Skipping archive."
  exit 0
fi

echo "→ Packaging current deployment..."
tar --exclude="${APP_DIR}/node_modules" \
    --exclude="${APP_DIR}/.next/cache" \
    -czf "${BACKUP_DIR}/${ARCHIVE_NAME}" -C "${APP_DIR}" .

echo "✓ Backup created successfully: ${BACKUP_DIR}/${ARCHIVE_NAME}"

# Rotate backups: Keep only latest 7 backups
echo "→ Rotating backups (retaining latest 7)..."
ls -t "${BACKUP_DIR}"/backup_*.tar.gz 2>/dev/null | tail -n +8 | xargs -r rm -f

echo "✓ Backup rotation complete."
