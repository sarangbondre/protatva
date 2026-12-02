# Deploying to a VPS

One box runs everything: storefront, API, worker, Postgres, Redis and Caddy.
Written against Ubuntu 24.04 on a Hostinger KVM VPS, but nothing here is
Hostinger-specific — any provider that gives you root and Docker works the
same way.

Budget about 40 minutes, most of it waiting for the first image build.

---

## Before you start

| | |
|---|---|
| VPS | 2 vCPU, 4 GB RAM minimum. The stack caps itself at ~1.9 GB; the second core is for builds. |
| OS | Ubuntu 24.04, with Docker. Hostinger can preinstall Docker from its OS/application list — take that option. |
| DNS | Access to wherever `protatvanutrition.com` is managed. |

**On the region.** Pick the one nearest your customers. Warsaw to India is
roughly 150 ms each way; from Mumbai it would be under 30 ms. For a pre-launch
page that nobody is hammering it does not matter much, and you can put
Cloudflare in front later to hide most of it — but it is worth knowing before
the shop goes live, because a VPS cannot usually be moved between regions
without a reinstall.

---

## 1. Point the DNS first

Do this before anything else: Caddy asks Let's Encrypt for certificates on its
first start, and that fails unless the names already resolve to the box.

Two A records, both pointing at the VPS's IPv4 address:

```
@          A    <your.server.ip>
console    A    <your.server.ip>
```

Check it has spread before continuing:

```bash
dig +short protatvanutrition.com console.protatvanutrition.com
```

Both lines must come back as your server's IP. If you use Cloudflare, set both
records to **DNS only** (grey cloud) for now — the orange cloud proxies the
ACME challenge and Caddy never gets its certificate.

## 2. Get onto the box and lock the door

```bash
ssh root@<your.server.ip>
```

```bash
adduser --disabled-password --gecos "" deploy && usermod -aG sudo,docker deploy
mkdir -p /home/deploy/.ssh && cp ~/.ssh/authorized_keys /home/deploy/.ssh/ && chown -R deploy:deploy /home/deploy/.ssh && chmod 700 /home/deploy/.ssh
```

Then disable password logins — this is the single highest-value thing you will
do to that machine:

```bash
sed -i 's/^#\?PermitRootLogin.*/PermitRootLogin no/; s/^#\?PasswordAuthentication.*/PasswordAuthentication no/' /etc/ssh/sshd_config && systemctl restart ssh
```

Open only what is needed:

```bash
ufw allow OpenSSH && ufw allow 80 && ufw allow 443 && ufw --force enable
```

Reconnect as `deploy` and confirm Docker is there:

```bash
docker --version && docker compose version
```

If it is missing: `curl -fsSL https://get.docker.com | sudo sh`

## 3. Clone and configure

```bash
git clone https://github.com/sarangbondre/protatva.git && cd protatva
```

```bash
cp .env.production.example .env
```

Generate the two secrets and keep them somewhere safe:

```bash
echo "POSTGRES_PASSWORD=$(openssl rand -base64 24)"; echo "JWT_SECRET=$(openssl rand -base64 48)"
```

Then edit `.env` and fill in every blank. The ones that bite:

- `DATABASE_URL` embeds `POSTGRES_PASSWORD` — change it in **both** places.
- `PUBLIC_SITE_URL` and `PUBLIC_CONSOLE_URL` are **build arguments**, inlined
  into the JavaScript bundles. Changing one later means a rebuild, not a
  restart.
- `SEED_STAFF_PASSWORD` creates your console login on first boot. Change it
  after you have signed in.
- Leave `NOTIFY_SMS_DRIVER=log` until you have a DLT-approved MSG91 template.
  Signups are still recorded; the welcome message just goes to the worker's log
  instead of a phone.

## 4. Build, migrate, then start

Order matters. The API seeds a staff user on boot and exits if the tables are
not there yet, so bring up the database first and migrate before the rest.

```bash
docker compose -f docker-compose.prod.yml up -d --build postgres redis
```

```bash
docker compose -f docker-compose.prod.yml run --rm api node dist/platform/db/migrate.js
```

That builds the API image on the way through and prints `migrations applied`.
It is safe to run again later; applied migrations are skipped.

## 5. Start everything else

```bash
docker compose -f docker-compose.prod.yml up -d --build
```

The first run takes 5–15 minutes — three more images get built from source.
Later deploys reuse the layer cache and take about a minute.

```bash
docker compose -f docker-compose.prod.yml ps
```

All six should read `Up`, with `postgres`, `redis` and `api` also `(healthy)`.

## 6. Check it

```bash
curl -fsS https://protatvanutrition.com/api/health && echo OK
```

Then in a browser:

- `https://protatvanutrition.com` — the padlock should be real, and the footer
  should show the FSSAI number rather than a red warning.
- Join the waiting list with your own number. If you see **"Email us to be told
  first"** instead of a text field, `PUBLIC_SITE_URL` was empty at build time —
  fix `.env` and rebuild.
- `docker compose -f docker-compose.prod.yml logs worker` — the welcome message
  is printed there while the driver is `log`.
- `https://console.protatvanutrition.com` — sign in with `SEED_STAFF_EMAIL` and
  `SEED_STAFF_PASSWORD`, and the signup you just made should be listed.

## 7. Back it up

A VPS is yours to lose. Weekly provider snapshots are not enough on their own —
they restore the whole machine, not one bad table.

```bash
mkdir -p ~/backups
```

Add to `crontab -e`:

```
0 3 * * * cd /home/deploy/protatva && docker compose -f docker-compose.prod.yml exec -T postgres pg_dump -U protatva protatva | gzip > ~/backups/protatva-$(date +\%F).sql.gz && find ~/backups -name '*.sql.gz' -mtime +30 -delete
```

Copy one off the box and restore it somewhere else at least once. A backup you
have never restored is a rumour.

---

## Deploying a change

```bash
cd ~/protatva && git pull && docker compose -f docker-compose.prod.yml up -d --build
```

Run the migration command from step 4 again if the change touched a schema.
There is a few seconds of downtime while containers swap — acceptable now, and
the fix when it is not is `deploy.replicas` plus Caddy's load balancing, which
needs no application change.

## When something is wrong

| Symptom | Cause |
|---|---|
| No certificate, Caddy retrying | DNS not pointing here yet, or Cloudflare's orange cloud is on. `docker compose -f docker-compose.prod.yml logs edge` |
| Waiting-list field replaced by an email link | `PUBLIC_SITE_URL` was empty when the image was built. Fix `.env`, rebuild. |
| `api` restarting, logs say `relation "identity.staff_users" does not exist` | Everything was started before the migration. Run step 4's migrate command, then `docker compose -f docker-compose.prod.yml restart api`. |
| `api` restarting, logs say `ECONNREFUSED` | `DATABASE_URL` disagrees with `POSTGRES_PASSWORD`, or still points at `localhost` instead of `postgres`. |
| Console signs in then 401s | `CONSOLE_ORIGIN` does not match the URL in the address bar, so the cookie is dropped. |
| Build killed partway | Out of memory on a 1-core/2 GB box. Add swap: `fallocate -l 2G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile` |

## What this does not do

Email and SMS still need a provider, and payments are not built yet. See the
tables in the root `README.md`.

---

## Verified 2 December 2026

The whole of this file was run against the real production images on a laptop,
with Caddy serving `localhost` and `console.localhost` over plain HTTP in place
of the two domains:

- all six containers came up, three reporting healthy
- `migrations applied`, and the API recovered from its pre-migration crash loop
- the storefront served the waiting-list field, not the email fallback, and the
  footer carried the FSSAI number from `.env`
- a signup through Caddy's `/api` reached the worker, which rendered the
  welcome SMS to its log
- a staff sign-in on the console origin kept its cookie and listed that lead

Untested here: Let's Encrypt, which needs real public DNS.
