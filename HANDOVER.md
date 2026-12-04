# Handover: deploy BackSkill to the VPS

This is the brief for the agent (or person) who publishes the site. Read it fully before running anything.
Detailed reference: [`DEPLOY.md`](DEPLOY.md). Product and content context: [`README.md`](README.md), [`docs/prd.md`](docs/prd.md).

## Goal

Deploy the BackSkill website from branch **`site-v1`** of `https://github.com/alfainvestby-source/backskill` to the Hostinger VPS **`srv1369294.hstgr.cloud`**,
first on a **password-protected staging host `new.backskill.com`**. Do **not** touch `www.backskill.com` or `backskill.com` (they serve the current live site) until the owner explicitly approves the production switch.

## What the app is

- TanStack Start (React 19, SSR) built to a self-contained Node server (`.output/server/index.mjs`, port 3000).
- Deployed with **Docker Compose**: service `web` (Node app) behind service `caddy` (reverse proxy with automatic Let's Encrypt HTTPS).
- Config lives in `.env` (copy from `.env.example`). Several values are **baked in at build time** (`VITE_*`), so rebuild after changing them.
- Leads from the contact form are stored in the Docker volume `leads` as `/data/leads.jsonl` (personal data: keep it, back it up, never print it to logs or chat).

## Rules

1. Ask the owner before anything destructive or outward-facing: stopping existing services or containers, freeing ports 80/443, changing DNS, changing the firewall, or switching production hostnames.
2. Never paste secrets (passwords, hashes, SSH keys, tokens) into chat, commits or logs. Keep them in `/opt/backskill/.env` on the server only (`chmod 600`).
3. Do not commit server-specific files (`.env`, data) to the repository.
4. If something fails, stop and report the exact command and error. Don't work around it by disabling TLS, opening extra ports or running as a different user without asking.

## Steps

### 1. Inspect the server (read-only)
```bash
uname -a; cat /etc/os-release | head -3
docker --version; docker compose version
sudo ss -ltnp | grep -E ':(80|443)\b' || echo "80/443 free"
curl -s -4 ifconfig.me; echo
```
- If Docker is missing: `curl -fsSL https://get.docker.com | sh` (ask first).
- If **ports 80/443 are already used** (nginx, Apache, Hostinger panel, another Caddy): stop and report what uses them. The owner chooses between freeing them (main path) or **DEPLOY.md option B**: run only the `web` container on `127.0.0.1:3000` and add a server block to the existing proxy.

### 2. DNS (owner action or with owner approval)
Create an **A record `new.backskill.com` → the VPS IPv4** (plus AAAA if the VPS has IPv6). Wait until it resolves:
```bash
dig +short new.backskill.com
```
Don't start Caddy before this resolves to the VPS, otherwise Let's Encrypt fails and rate-limits.

### 3. Get the code
```bash
sudo mkdir -p /opt/backskill && sudo chown "$USER" /opt/backskill
git clone --branch site-v1 https://github.com/alfainvestby-source/backskill.git /opt/backskill
cd /opt/backskill
```

### 4. Configure staging
```bash
cp .env.example .env && chmod 600 .env
docker run --rm caddy:2-alpine caddy hash-password --plaintext '<password chosen by the owner>'
```
Set these values in `.env`:
```
SITE_HOST=new.backskill.com
APEX_HOST=staging-apex.invalid
VITE_SITE_URL=https://new.backskill.com
CADDYFILE=Caddyfile.staging
ROBOTS_DISALLOW=1
STAGING_USER=backskill
STAGING_HASH=<hash from the command above>
VITE_DEFAULT_THEME=default
VITE_DEFAULT_MOTION=
VITE_THEME_PICKER=1
LEAD_WEBHOOK_URL=
```
In `.env`, a bcrypt hash containing `$` must be written as `$$` (Docker Compose interpolation), or wrapped in single quotes.

### 5. Build and start
```bash
docker compose up -d --build
docker compose ps
docker compose logs --tail=50 web
docker compose logs -f caddy   # wait for "certificate obtained successfully", then Ctrl+C
```
The image build runs `npm ci`, the content check and the production build. It has not been built on a real Docker host yet, so this is its first real run. If it fails, report the full error.

### 6. Verify
```bash
scripts/smoke.sh https://new.backskill.com 'backskill:<password>'
curl -sI https://new.backskill.com/en/ | head -1          # expect 401 without credentials
curl -s -u 'backskill:<password>' https://new.backskill.com/robots.txt   # expect "Disallow: /" on staging
```
`smoke.sh` must print **SMOKE TEST PASSED**. Then open `https://new.backskill.com/en/` in a browser, log in, and check:
- the theme picker button (bottom right) switches themes
- the hero search and the Roles page filter work
- one test submission of the "Book a call" form, then confirm it was stored:
  `docker compose exec web sh -c 'wc -l /data/leads.jsonl'` (print the line count only, not the content)

### 7. Report back to the owner
- staging URL and the result of `smoke.sh`
- what was installed or changed on the server (Docker, firewall, ports)
- anything that blocked you

## Updating staging later
```bash
cd /opt/backskill && git pull && docker compose up -d --build && scripts/smoke.sh https://new.backskill.com 'backskill:<password>'
```

## Production switch (only after the owner's explicit go-ahead)

Pre-conditions, owned by BackSkill:
- All business facts in `src/content/facts.ts` filled in (`STRICT_FACTS=1 npm run check:content` passes)
- Imprint and privacy policy finalised, and `noindex: true` removed from those pages in `src/content/pages/company.ts`
- Theme chosen and native-speaker review of the DE and SV copy done

Then:
1. DNS: `www` and `@` A records → VPS IP. This takes the old site offline once it propagates.
2. `.env`: `SITE_HOST=www.backskill.com`, `APEX_HOST=backskill.com`, `VITE_SITE_URL=https://www.backskill.com`, `CADDYFILE=Caddyfile`, `ROBOTS_DISALLOW=0`, `VITE_THEME_PICKER=0`, `VITE_DEFAULT_THEME=<chosen>`, `VITE_DEFAULT_MOTION=<spark or empty>`
3. `docker compose up -d --build`, then `scripts/smoke.sh https://www.backskill.com`
4. Check `curl -sI https://backskill.com/` redirects to `https://www.backskill.com/`
5. Owner: add the site to Google Search Console and Bing Webmaster Tools and submit `/sitemap.xml`
