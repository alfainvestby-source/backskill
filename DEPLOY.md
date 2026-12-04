# Deploying BackSkill to the VPS

> Deploying agent: start with [`HANDOVER.md`](HANDOVER.md). This file is the detailed reference.

Target: Hostinger VPS `srv1369294.hstgr.cloud`, domain `www.backskill.com` (apex `backskill.com` redirects to www).
The app is a self-contained Node server (`.output/server/index.mjs`). The recommended setup is **Docker Compose with Caddy**, which obtains and renews Let's Encrypt certificates automatically.

> **Important:** www.backskill.com currently serves the old BackSkill training-SaaS site. Deploy to a **staging host first** (e.g. `new.backskill.com`), review, then switch the production hostnames. Pointing DNS for www/apex at this VPS replaces the old site.

## 1. Prerequisites on the VPS

```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com | sh
sudo usermod -aG docker $USER   # log out and in again
docker compose version
```

Ports 80 and 443 must be free (stop any existing nginx/apache, or use option B below) and open in the VPS firewall (Hostinger panel → Firewall, and `ufw allow 80,443/tcp` if ufw is active).

## 2. DNS (at the domain's DNS provider)

| Record | Name | Value |
|---|---|---|
| A | `new` (staging) | VPS IPv4 |
| A | `www` | VPS IPv4 (only at production switch) |
| A | `@` (apex) | VPS IPv4 (only at production switch) |
| AAAA | same names | VPS IPv6, if the VPS has one |

Check propagation with `dig +short new.backskill.com` before starting Caddy, otherwise certificate issuance fails and is rate-limited.

## 3. Staging deploy

```bash
git clone https://github.com/alfainvestby-source/backskill.git /opt/backskill
cd /opt/backskill
cp .env.example .env
docker run --rm caddy:2-alpine caddy hash-password --plaintext 'choose-a-password'
```

Edit `.env`:

```
SITE_HOST=new.backskill.com
APEX_HOST=staging-apex.invalid
VITE_SITE_URL=https://new.backskill.com
CADDYFILE=Caddyfile.staging
ROBOTS_DISALLOW=1
STAGING_USER=backskill
STAGING_HASH=<hash from above>
LEAD_WEBHOOK_URL=            # optional: CRM / Slack / n8n webhook
```

`APEX_HOST` must not be a real domain on staging. The staging Caddyfile has no apex block, so the value is unused, but keep it non-routable.

```bash
docker compose up -d --build
docker compose logs -f caddy     # wait for "certificate obtained successfully"
curl -I https://new.backskill.com/en/   # expect 401 without credentials (basic auth), 200 with
```

## 4. Production switch (after review and after the launch checklist)

1. Fill all facts in `src/content/facts.ts` and run `STRICT_FACTS=1 npm run check:content` (must pass).
2. Finalise the privacy policy and imprint, then remove `noindex: true` from those pages in `src/content/pages/company.ts`.
3. Point `www` and `@` DNS records at the VPS.
4. Set `.env` to:
   ```
   SITE_HOST=www.backskill.com
   APEX_HOST=backskill.com
   VITE_SITE_URL=https://www.backskill.com
   CADDYFILE=Caddyfile
   ROBOTS_DISALLOW=0
   ```
5. `docker compose up -d --build`
6. Verify:
   ```bash
   curl -sI https://backskill.com/ | grep -i location        # → https://www.backskill.com/
   curl -sI https://www.backskill.com/ | grep -i location    # → /en/
   curl -s https://www.backskill.com/robots.txt
   curl -s https://www.backskill.com/sitemap.xml | head
   ```
7. Add the property in Google Search Console and Bing Webmaster Tools, and submit `https://www.backskill.com/sitemap.xml`.
8. Redirect old SaaS URLs if they had traffic (`/pricing`, `/about`, campaign paths): add `redir /old-path /en/new-path/ 301` lines in `deploy/Caddyfile`.

## 5. Updates

```bash
cd /opt/backskill && git pull && docker compose up -d --build
```

The `leads` volume keeps `/data/leads.jsonl` across deploys. Read it with
`docker compose exec web cat /data/leads.jsonl` and back it up (it contains personal data, so treat it under your GDPR retention rules).

## Option B: behind an existing reverse proxy (nginx / Hostinger panel)

Run only the app and proxy to it:

```bash
docker build -t backskill-site --build-arg VITE_SITE_URL=https://www.backskill.com .
docker run -d --name backskill --restart unless-stopped -p 127.0.0.1:3000:3000 -v backskill-leads:/data backskill-site
```

nginx server block (TLS via certbot):

```nginx
server {
  server_name www.backskill.com;
  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
server { server_name backskill.com; return 308 https://www.backskill.com$request_uri; }
```

The app itself already issues the trailing-slash and `/` → `/en/` redirects. Caddy adds a 301 for `/en` → `/en/` (the router alone answers 307); in nginx add:
`rewrite ^(/(?:en|de-de|de-at|de-ch|sv-se)(?:/[^.]*[^/.])?)$ $1/ permanent;`

## Option C: plain Node without Docker

Node ≥ 22.12 on the VPS: `npm ci && npm run build`, then run `node .output/server/index.mjs` under systemd or pm2 with `PORT=3000 LEADS_DIR=/var/lib/backskill`, behind nginx/Caddy as in option B.

## Health check

`GET /robots.txt` returns 200 when the app is up (used by the Docker HEALTHCHECK).
