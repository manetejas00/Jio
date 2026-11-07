# Hostinger Production Deployment & Maintenance Guide

**Project:** JIO Marketing / The Natural Bites  
**Production Domain:** [https://thenaturalbites.com](https://thenaturalbites.com)  
**Local Development:** [http://localhost:4000](http://localhost:4000)  
**Hosting Provider:** Hostinger  
**Architecture:** Next.js 16 (App Router) Standalone Server + PM2 Cluster + Nginx Reverse Proxy + Let's Encrypt SSL  

---

## 1. Executive Summary & Production Architecture

This project is built on **Next.js 16.4.3** with React 19, TypeScript, and hardware-accelerated GSAP animations. Next.js App Router utilizes Partial Prerendering (`PPR`) and server-rendered components, which run optimally inside a persistent Node.js runtime environment.

### Target Deployment Topology
```
                  [ Clients / Web Browsers ]
                              │
                              ▼
                https://thenaturalbites.com
                              │
                    [ Hostinger DNS ]
                A Record -> Server IP (Port 80/443)
                              │
                              ▼
            [ Hostinger VPS / Cloud Server (Linux) ]
                              │
                    [ Nginx Reverse Proxy ]
               ├── Handles SSL / TLS (Let's Encrypt)
               ├── Serves Static Assets (/_next/static/, /public/)
               ├── Enforces Security Headers & Gzip Compression
               └── Reverse Proxies Dynamic Traffic to 127.0.0.1:3000
                              │
                              ▼
                [ PM2 Process Manager (Cluster) ]
               └── Next.js Standalone Server (server.js)
```

---

## 2. Technology Stack & Hostinger Plan Requirements

| Layer | Technology | Version | Notes |
| :--- | :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | `16.4.3` | Configured with `output: "standalone"` |
| **Runtime** | Node.js | `20.x LTS` | Requires Node.js 18.17+ or 20.x |
| **UI Library** | React / React DOM | `19.3.0` | Concurrent rendering enabled |
| **Animation Engine** | GSAP | `3.15.1` | ScrollTrigger, Flip, SplitText |
| **Process Manager** | PM2 | `latest` | High-availability cluster mode |
| **Reverse Proxy** | Nginx | `1.18+` | HTTP/2, SSL termination, caching |
| **SSL / TLS** | Certbot / Let's Encrypt | `TLS 1.2 / 1.3` | Auto-renewing certificates |

### Recommended Hostinger Plans
1. **Hostinger KVM VPS (Recommended — KVM 1 or KVM 2)**:
   * Full root SSH access.
   * Native systemd and PM2 support for persistent Node.js processes.
   * Full control over Nginx, SSL certificates, firewall, and automated deployment scripts.
2. **Hostinger Cloud Startup / Professional**:
   * Isolated resources with dedicated IP.
   * Access to hPanel Node.js application manager.
3. **Hostinger Web Hosting (with Node.js Selector)**:
   * CloudLinux Passenger application manager.
   * Entry point: `server.js` using `.next/standalone`.

---

## 3. Domain & DNS Configuration (`thenaturalbites.com`)

The domain `thenaturalbites.com` is registered on Hostinger. To point it to your production server:

### DNS Records Table
| Type | Name / Host | Value / Target | TTL | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **A** | `@` | `<YOUR_HOSTINGER_SERVER_IP>` | `300` | Points root domain to Hostinger server |
| **CNAME** | `www` | `thenaturalbites.com.` | `300` | Points www to root canonical domain |
| **A** | `www` | `<YOUR_HOSTINGER_SERVER_IP>` | `300` | *(Alternative if CNAME is not used)* |
| **MX** | `@` | *Preserve existing Hostinger / Titan Mail records* | `3600` | **DO NOT DELETE**: Preserves email services |
| **TXT** | `@` | *Preserve SPF / DKIM / DMARC records* | `3600` | **DO NOT DELETE**: Preserves email deliverability |

> **DNS Verification Command:**
> ```bash
> dig thenaturalbites.com +short
> dig www.thenaturalbites.com +short
> ```

---

## 4. Initial Server Setup (Hostinger VPS)

If deploying to a Hostinger VPS (Ubuntu 22.04 / 24.04 LTS), execute these commands once via SSH:

### Step 1: Update System Packages & Install Node.js 20 LTS
```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl wget git nginx ufw rsync certbot python3-certbot-nginx

# Install Node.js 20.x LTS from NodeSource
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Verify versions
node -v  # Should be v20.x
npm -v   # Should be 10.x

# Install PM2 process manager globally
sudo npm install -g pm2
```

### Step 2: Configure Application Directory Structure
```bash
sudo mkdir -p /var/www/thenaturalbites/current
sudo mkdir -p /var/www/thenaturalbites/logs
sudo mkdir -p /var/www/thenaturalbites/backups

# Set ownership to your deploy user (e.g. root or deploy)
sudo chown -R $USER:$USER /var/www/thenaturalbites
sudo chmod -R 755 /var/www/thenaturalbites
```

### Step 3: Configure Nginx & SSL
Copy `deployment/nginx.conf` into `/etc/nginx/sites-available/thenaturalbites.com`:
```bash
sudo cp /var/www/thenaturalbites/current/deployment/nginx.conf /etc/nginx/sites-available/thenaturalbites.com
sudo ln -sf /etc/nginx/sites-available/thenaturalbites.com /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
```

Obtain free SSL certificate via Certbot:
```bash
sudo certbot --nginx -d thenaturalbites.com -d www.thenaturalbites.com --non-interactive --agree-tos -m admin@thenaturalbites.com
sudo nginx -t && sudo systemctl reload nginx
```

---

## 5. Automated Deployment Workflow

The repository includes a complete deployment automation suite inside the `deployment/` directory.

### Available Automation Scripts
| Script | Command | Purpose |
| :--- | :--- | :--- |
| **One-Command Deploy** | `./deployment/deploy.sh` | Builds, packages, syncs to Hostinger, and reloads PM2 |
| **Pre-Deploy Check** | `./deployment/pre-deploy-check.sh` | Verifies TypeScript types, lints, and builds standalone bundle |
| **Post-Deploy Smoke Test** | `./deployment/post-deploy-check.sh` | Tests live HTTP 200, SSL, and security headers |
| **Backup** | `./deployment/backup.sh` | Archives current deployment into timestamped `.tar.gz` |
| **Restore / Rollback** | `./deployment/restore.sh` | Restores the latest or selected backup in seconds |
| **Health Check Probe** | `./deployment/health-check.sh` | Lightweight uptime check for monitoring |

### How to Run a Production Deployment
```bash
# 1. Set your Hostinger connection environment variables (or save in .env)
export HOSTINGER_HOST="<YOUR_SERVER_IP>"
export HOSTINGER_USER="root"        # or your Hostinger SSH user
export HOSTINGER_PORT="22"

# 2. Execute the single deployment command
./deployment/deploy.sh
```

The script will:
1. Run local TypeScript and Next.js production build checks.
2. Assemble the standalone package (`.next/standalone`, static assets, and `public/`).
3. Connect to Hostinger and trigger a pre-deployment backup.
4. Rsync the new build to `/var/www/thenaturalbites/current/`.
5. Execute zero-downtime reload via `pm2 reload thenaturalbites`.
6. Run live smoke tests against `https://thenaturalbites.com`.

---

## 6. Alternative: Hostinger hPanel Node.js Application Setup

If using Hostinger Shared or Cloud Hosting via **hPanel** (without root VPS):
1. Log in to **Hostinger hPanel** -> **Websites** -> Select `thenaturalbites.com`.
2. Navigate to **Advanced** -> **Node.js**:
   * **Node.js version:** Select `20.x`.
   * **Application root:** `domains/thenaturalbites.com/public_html`
   * **Application startup file:** `server.js`
   * **Application URL:** `https://thenaturalbites.com`
3. Run `npm run build` locally.
4. Upload the contents of `/tmp/thenaturalbites_deploy_staging/` (generated by `./deployment/deploy.sh`) to `public_html/`.
5. Click **Restart** in hPanel Node.js manager.

---

## 7. GitHub Actions CI/CD Setup

Automated deployment on push to `main` is configured via `.github/workflows/deploy.yml`.

To enable automatic GitHub deployments:
1. Go to your GitHub repository -> **Settings** -> **Secrets and variables** -> **Actions**.
2. Add the following repository secrets:
   * `HOSTINGER_HOST`: Your server IP address.
   * `HOSTINGER_USER`: SSH username (e.g. `root` or `u123456789`).
   * `HOSTINGER_PORT`: SSH port (default `22`).
   * `HOSTINGER_SSH_KEY`: Private SSH key authorized in Hostinger `~/.ssh/authorized_keys`.
   * `HOSTINGER_PATH`: Destination path (default `/var/www/thenaturalbites/current`).
3. Any future push or merged PR to `main` will automatically build, test, and deploy to Hostinger.

---

## 8. Backup & Disaster Recovery Procedures

### Automatic Backup Routine
* Pre-deployment backups are automatically triggered before every release by `./deployment/deploy.sh`.
* Backups are stored in `/var/www/thenaturalbites/backups/`.
* Backups rotate automatically, keeping the 7 most recent snapshots.

### Manual Backup Creation
```bash
./deployment/backup.sh
```

### Rollback to Previous Release
If an unexpected issue occurs in production, rollback immediately:
```bash
# Rolls back to the most recent backup snapshot
./deployment/restore.sh

# Or restore a specific timestamped archive:
./deployment/restore.sh /var/www/thenaturalbites/backups/backup_20261107_120000.tar.gz
```

---

## 9. Performance, Caching & SEO

1. **Standalone Asset Isolation**:
   * Static assets under `/_next/static/` are immutable and served with `Cache-Control: public, max-age=31536000, immutable`.
   * Public assets under `/public/` are served with 30-day browser caching.
2. **SEO Verification**:
   * Robots.txt is available at: `https://thenaturalbites.com/robots.txt`
   * Dynamic XML Sitemap is available at: `https://thenaturalbites.com/sitemap.xml`
   * Canonical domain: `https://thenaturalbites.com` (enforced via Nginx 301 redirects from `http://` and `www`).
3. **Security Headers**:
   * HSTS (`max-age=63072000; includeSubDomains; preload`).
   * X-Frame-Options: `SAMEORIGIN`.
   * X-Content-Type-Options: `nosniff`.
   * Strict Referrer Policy and Permissions Policy enabled.

---

## 10. Monitoring & Maintenance

* **Check Application Status:**
  ```bash
  pm2 status
  ```
* **View Live Application Logs:**
  ```bash
  pm2 logs thenaturalbites --lines 100
  ```
* **Restart Application:**
  ```bash
  pm2 restart thenaturalbites
  ```
* **Check Nginx Status:**
  ```bash
  sudo systemctl status nginx
  ```
* **Check Nginx Error Logs:**
  ```bash
  sudo tail -f /var/log/nginx/thenaturalbites.error.log
  ```
