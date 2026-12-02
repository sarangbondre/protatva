# Deploying free, on Vercel

The whole thing — brand site, working waiting list, admin login — on Vercel's
free tier plus a free Postgres. No card, no server to patch.

**Two Vercel projects**, not four. Vercel's import screen says "multiple apps
detected"; you decline it both times and set a Root Directory instead.

| Project | Root directory | Serves |
|---|---|---|
| `protatva` | `apps/storefront` | The public site, at `protatvanutrition.com` |
| `protatva-api` | `apps/api` | The API **and** the admin console, on one origin |

The console ships as static files inside the API project on purpose. The staff
session cookie is `SameSite=Lax`, so it is only ever sent to the origin that
set it — put the console on a different domain from the API and the login
appears to succeed and then every request 401s. One origin, no such problem.

The storefront reaches the API by proxy: `next.config.mjs` rewrites
`/api/*` to the API project, so the browser only ever sees one origin there
too. That is the same arrangement Caddy gives us on a real server.

### What the two `vercel.json` files say

Both are validated against Vercel's published schema with
`additionalProperties: false`, so **no key it does not recognise is allowed**
— including a `"// note"` key used as a comment. There is nowhere to write a
comment in these files, which is why the reasoning lives here instead.

`apps/api/vercel.json` builds the shared packages, then the API, then the
console with `VITE_API_URL=/`, and copies the console's bundle into `public/`
as the project's static output. That is what puts the console and the API on
one origin. The rewrite sends anything that is not `/api/*` to the console's
SPA entry.

`apps/storefront/vercel.json` compiles `@protatva/contracts` before
`next build`, because the storefront imports it from `dist/` and Vercel does
not build workspace dependencies on its own.

### What you give up by not paying

- **Cold starts.** The API sleeps when idle. The first request after a quiet
  spell takes a second or two. Nobody notices on a signup form.
- **No worker.** Nothing drains the outbox, so no welcome SMS is sent. The
  signup is still recorded, and the event is still in `platform.outbox` waiting
  — that is what an outbox is for. You are not losing anything you have today,
  because the SMS driver is `log` until there is a DLT-approved template.
- **Hobby is specified as non-commercial.** A brand site is commercial. In
  practice pre-launch pages live on Hobby constantly; it is still their call,
  not mine.

---

## 1. A database (5 minutes)

Sign up at **neon.tech** → create a project in the region closest to you.

Copy the **pooled** connection string — Neon shows both, and the pooled one
has `-pooler` in the host. Serverless functions come and go constantly, so the
pooler is what stops them exhausting the connection limit.

It looks like:

```
postgresql://USER:PASSWORD@ep-something-pooler.region.aws.neon.tech/neondb?sslmode=require
```

## 2. Create the tables

From your laptop, in the repo:

```bash
DATABASE_URL="<paste the neon url>" pnpm db:migrate
```

It prints `migrations applied`. Nothing else connects to Neon from your
machine, so this is the only time you need the URL locally.

## 3. The API project

**vercel.com/new** → import `sarangbondre/protatva`.

- **Root Directory** → `apps/api`
- **Project Name** → `protatva-api`
- Leave the build and install commands alone — `apps/api/vercel.json` sets them.

Add these environment variables before the first deploy:

| Name | Value |
|---|---|
| `DATABASE_URL` | the Neon pooled URL |
| `JWT_SECRET` | `openssl rand -base64 48` |
| `DB_POOL_MAX` | `1` |
| `SESSION_TTL_HOURS` | `720` |
| `SEED_STAFF_EMAIL` | your admin email |
| `SEED_STAFF_PASSWORD` | a real password — this creates the account |
| `NOTIFY_SMS_DRIVER` | `log` |
| `NOTIFY_EMAIL_DRIVER` | `log` |
| `STOREFRONT_ORIGIN` | `https://protatvanutrition.com` — no trailing slash |
| `CONSOLE_ORIGIN` | `https://admin.protatvanutrition.com` |

Deploy. You get something like `https://protatva-api.vercel.app` — **copy that
URL**, the next project needs it.

### Turn off Deployment Protection

New projects are created with **Vercel Authentication** on, which puts a Vercel
login wall in front of the deployment. You will not notice it — you are signed
in — but everyone else gets bounced, and so does any request from the
storefront's proxy.

Project → **Settings → Deployment Protection** → Vercel Authentication →
**switch the toggle off**. Do this on **both** projects.

Changing the *scope* is not enough, and this is the part that wastes an
afternoon. The scope choices are **Standard Protection** and **All
Deployments**, and Vercel's own wording for the first is that it "protects all
domains except production domains" — then, specifically: "When you enable
Standard Protection, the production generated deployment URL becomes
restricted." So under Standard Protection every `*.vercel.app` URL stays behind
the wall, branch aliases included. Only a production **custom** domain is
exempt.

Which means that until `protatvanutrition.com` is attached, the toggle has to
be off or nothing is reachable. Disabling it needs no redeploy — "Disabling
Vercel Authentication renders all existing deployments unprotected."

A quick way to tell from outside:

```bash
curl -s https://<the-url>/api/health
```

`Protected by Vercel Authentication` means it is still on.

### Give the API its own subdomain

The API project gets `admin.protatvanutrition.com`. Two reasons, and the
second one matters more than it looks:

1. Its address stops being a Vercel-generated string you have to look up, so
   `API_ORIGIN` and `CONSOLE_ORIGIN` are things you can type from memory, and
   they do not move when a branch alias does.
2. A production **custom** domain is the one address Standard Protection
   leaves alone. So even with Vercel Authentication on, this subdomain answers
   — which makes it the reliable way to reach the API, rather than fighting
   the toggle.

Vercel first, because it generates the value you then type into DNS. API
project → **Settings → Domains** → enter `admin.protatvanutrition.com` → Add.
It will show *Invalid Configuration* and print the CNAME target to create.

### Adding a DNS record at Hostinger

The domain's nameservers are `helios`/`aster.dns-parking.com`, which are
Hostinger's, so hPanel holds the zone.

**Domains → DNS**, pick the domain, and use the **DNS records** tab — the card
is called *Manage DNS records*. Add:

| Field | Value |
|---|---|
| Type | `CNAME` |
| Name | `admin` — just the label. Hostinger appends the domain itself. |
| Target | the value Vercel printed |
| TTL | leave the default, `14400` |

Then **Add Record**, and back in Vercel the domain verifies itself and the
certificate is issued.

Do **not** use the *Create subdomain* button. That is for subdomains Hostinger
itself hosts, and we want this name resolving away from Hostinger entirely — a
DNS record and nothing else.

Hostinger's docs say to allow up to 24 hours to propagate; a name that never
existed before is usually live in minutes, because there is no stale answer
cached anywhere. Records being *replaced* — the apex, later — are the slow
ones, which is the argument for dropping their TTL a few hours beforehand.

Once it resolves, that address is the API's and the console's, for good.

### The admin account

These are not credentials that exist somewhere already. They are the admin
account being **created**: you pick both, and whatever you put in them is the
login. The email is only a username — nothing is ever sent to it, and it does
not have to be an inbox that works.

**The password must be at least 8 characters.** The seed does not check, but
the login does, so a shorter one creates an account that can never sign in.
Email case does not matter; both sides lower it.

If you have forgotten what you set, Settings → Environment Variables reveals
the values.

Two things about how the seed works:

- It runs when the **API function first boots**, not when the project deploys.
  Opening the console at `/` serves static files and never wakes the function,
  so nothing is created. Hit `/api/health` once to boot it.
- It only inserts when `identity.staff_users` is **empty**. Changing
  `SEED_STAFF_PASSWORD` afterwards does nothing, because a row already exists.
  To change it, delete the row in Neon and hit `/api/health` again.

Then set `CONSOLE_ORIGIN` to `https://admin.protatvanutrition.com` and redeploy.

## 4. The storefront project

**vercel.com/new** → import the same repo again.

- **Root Directory** → `apps/storefront`
- **Project Name** → `protatva`

| Name | Value |
|---|---|
| `NEXT_PUBLIC_API_URL` | `/` |
| `API_ORIGIN` | `https://admin.protatvanutrition.com` |
| `NEXT_PUBLIC_FSSAI_LICENCE` | `11526996000782` once you have confirmed it |

`NEXT_PUBLIC_API_URL=/` means "the API is on this origin" — true, because
`API_ORIGIN` makes this project proxy to it. Both are read at build time, so
changing either needs a redeploy, not a restart.

Deploy.

## 5. The domain

`protatvanutrition.com` currently serves the old page from a LiteSpeed/PHP
shared host. Pointing it here **replaces that page**, so do this last, once
the `.vercel.app` URL looks right.

Storefront project → **Settings → Domains** → add both
`protatvanutrition.com` and `www.protatvanutrition.com`.

Vercel then prints the two records to create. **Copy them from that screen** —
the values are per project now, not the fixed `cname.vercel-dns.com` they used
to be, and a target borrowed from another project will not validate:

| Host | Type | Value |
|---|---|---|
| `@` | `A` | the IPv4 address Settings → Domains shows |
| `www` | `CNAME` | the target it shows, like `xxxx.vercel-dns-017.com` |

Set those at whoever holds the domain's DNS today — the same panel as the old
host. Vercel issues the certificate once they resolve, which can take up to an
hour but is usually minutes. Vercel suggests making `www` primary and
redirecting the apex to it; either direction works.

Then go back to the **API** project, set `STOREFRONT_ORIGIN` to
`https://protatvanutrition.com` — no trailing slash, it is matched exactly
against the browser's `Origin` header — and redeploy it.

## 6. Check it

1. The storefront's `.vercel.app` URL — you should see a **field** that says
   "Mobile or email". If instead it says *"Email us to be told first"*, the
   storefront thinks it has no API: `NEXT_PUBLIC_API_URL` was not `/` at build
   time.
2. Put your own number in.
3. Open `https://admin.protatvanutrition.com`, sign in, and the number should be listed.
4. Only then move the domain.

---

## When something is wrong

| Symptom | Cause |
|---|---|
| `Protected by Vercel Authentication` | The Vercel Authentication toggle is still on. Narrowing its scope to Standard Protection does not free a `*.vercel.app` URL. |
| The console loads but the login is rejected | No staff row exists yet — the function has never booted. Hit `/api/health`, then try again. |
| "Email us to be told first" instead of the field | `NEXT_PUBLIC_API_URL` was not `/` when the storefront was built. Fix it, redeploy. |
| Signup returns a network error | `API_ORIGIN` is wrong or missing on the storefront project, so `/api` has nowhere to go. |
| Login succeeds then everything 401s | You put the console on a different origin from the API. It is meant to be served by the API project. |
| `relation "waitlist.leads" does not exist` | Step 2 was skipped. |
| `too many connections` from Neon | `DB_POOL_MAX` is not `1`, or you used the direct URL instead of the pooled one. |
| Build fails on a missing workspace package | Root Directory is wrong. It is `apps/api` and `apps/storefront`, never the repo root. |

## Moving off it later

Nothing here is a fork of the architecture — it is the same NestJS app, with
`src/vercel.ts` handing Vercel the Express instance instead of listening on a
port. When you want the worker, real SMS and no cold starts, `docs/DEPLOY.md`
puts all of it on one small box, and the only thing that changes is where
`DATABASE_URL` points.

---

## Verified 2 December 2026

The deployed shape was run locally first — the compiled serverless handler
behind a plain HTTP server, with the console's built bundle served as static
files beside it, which is exactly what `apps/api/vercel.json` describes:

- `/api/health` returned `database: up`
- a signup through `/api/waitlist` was written and came back `alreadyOnList: false`
- a staff login set its cookie, and `/api/admin/leads` returned that lead
- the same request without the cookie was refused
- in a browser: sign out, sign in again, and the waiting list rendered

Untested here: Vercel's own build and routing, and Neon.
