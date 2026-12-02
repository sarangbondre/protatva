# Protatva

Organic food D2C. Two applications, one modular event-driven backend.

| Surface | App | Runs on | Domain |
|---|---|---|---|
| Storefront | `apps/storefront` | Next.js 15, port 3100 | `protatvanutrition.com` |
| Console | `apps/console` | React + Vite, port 5173 | `console.protatvanutrition.com` |
| API | `apps/api` | NestJS, port 4000 | `/api` on both |
| Worker | `apps/worker` | Node + BullMQ | — |

Live roadmap of what is built: <https://claude.ai/artifact/1Atx9Acv3JqNmSpUi9afyY>

Tasks run through `pnpm -r`, which orders workspace packages topologically. Turbo was
tried and removed: it cannot parse pnpm 12's lockfile, so its `^build` ordering was
silently unenforced.

## Running it

```bash
cp .env.example .env
pnpm install
pnpm infra:up          # postgres + redis in Docker
pnpm db:migrate        # apply drizzle/0000_*.sql
pnpm dev               # api, worker, storefront, console together
```

Run `pnpm db:generate` only after you change a schema file; the first migration
is already committed.

**Ports.** Postgres is on **55432** and Redis on **56379**, not the defaults — this
machine already runs its own Postgres and Redis on 5432/6379, and a container bound
there is shadowed by them without any error. Override with `POSTGRES_HOST_PORT` and
`REDIS_HOST_PORT` if you prefer different ones.

Then open <http://localhost:3100> for the storefront and <http://localhost:5173> for the
console. Sign in to the console with `SEED_STAFF_EMAIL` / `SEED_STAFF_PASSWORD` from
`.env` — the API creates that user on first boot if the table is empty, and logs a warning
telling you to change the password.

Notification drivers default to `log`, so the welcome message is **printed to the
worker's console**. Nothing needs credentials to run the full signup flow locally.

## How a request becomes an event

Joining the waiting list exercises every seam in the architecture. The form takes
**one field** — a mobile number or an email address, whichever the person reaches
for — and works out which it got. There is no name and no one-time code: a
pre-launch list is not an account, and each extra box costs more signups than the
stray typo it catches.

```
POST /api/waitlist   {"contact": "9820041234"}      storefront → api
  └─ one transaction
       ├─ insert waitlist.leads                   waitlist module
       ├─ insert platform.outbox  waitlist.signup.created
       └─ insert platform.outbox  notification.requested
  COMMIT  ← the event cannot be lost after this point

  relay (apps/worker)   claims rows FOR UPDATE SKIP LOCKED → BullMQ
  consumer              renders the template → driver → SMS or email
```

A contact already on the list comes back `{alreadyOnList: true}` rather than an
error — signing up twice is someone who forgot, not a failure.

## The rules that keep it modular

1. **A module never reads another module's tables.** Each owns a Postgres schema
   (`identity.*`, `waitlist.*`). To use another module, depend on its exported service or
   subscribe to its events. Breaking this is how a modular monolith becomes a mud ball.
2. **Events are published through the outbox, inside the caller's transaction.**
   `OutboxService.publish` requires a transaction handle — there is deliberately no
   fire-and-forget overload, because that is the API that drops events.
3. **Delivery is at-least-once, so consumers are idempotent.** See `once()` in
   `apps/worker/src/consumers`. Anything touching money gets a database constraint rather
   than a Redis key.
4. **The API never calls a messaging provider.** It records intent as
   `notification.requested`; the worker owns drivers and retries. A slow provider cannot
   slow a request.
5. **Adding a module is one line in `app.module.ts` plus its own folder.** Nothing else in
   the API changes.

## Adding a domain module

```
apps/api/src/modules/<name>/
  <name>.schema.ts      pgSchema("<name>") + its tables
  <name>.service.ts     the logic; takes a tx for anything that publishes
  <name>.controller.ts  HTTP surface, validated with @protatva/contracts
  <name>.module.ts      exports only what other modules may use
```

Then register it in `apps/api/src/app.module.ts`, add its schema to
`apps/api/src/platform/db/schema.ts`, add any events to `packages/events/src/catalog.ts`,
and add the schema name to `drizzle.config.ts` and `migrate.ts`.

## What is deliberately not in-house

These need a licensed third party. Each sits behind an interface we own, so swapping the
provider does not reach into domain code.

| Need | Provider | Why not self-hosted |
|---|---|---|
| Payments | Razorpay / Cashfree | RBI payment-aggregator licence |
| SMS, WhatsApp | MSG91 / Gupshup | Carrier interconnect, DLT templates, Meta BSP |
| Bulk email | Amazon SES or SMTP | Deliverability reputation |
| Courier pickup | Shiprocket / Delhivery | Physical network |

## Before the storefront goes live

- Set `NEXT_PUBLIC_FSSAI_LICENCE` — the footer shows a warning until you do, and the
  number is legally required on a food business's website in India.
- Replace the placeholder copy in Our story, Privacy, Terms and Contact.
- Set a real `JWT_SECRET` (`openssl rand -base64 48`) and change the seeded staff password.
- Point `NOTIFY_SMS_DRIVER=msg91` with a DLT-approved template, or OTPs stay in the log.

## Verified on 26 Nov 2026

The whole P0 path was exercised in a browser against live Postgres and Redis:

- the one-field form rejected `nope` inline, without a round trip
- a mobile number and an email address each created a lead, published
  `waitlist.signup.created` and reached the log driver within a second
- posting the same number again returned `alreadyOnList` instead of an error
- the console listed all three leads as `subscribed` and exported them as CSV
- the storefront was checked at 375px and at desktop width

Test rows were deleted afterwards; the seeded staff user remains.

**Not yet exercised:** Caddy, and the storefront's static pages beyond the home
page (Our story, Privacy, Terms and Contact still carry placeholder copy).

## Deploying

One box runs everything. Step-by-step: **[docs/DEPLOY.md](docs/DEPLOY.md)**.

The short version, once DNS points at the server and `.env` is filled in from
`.env.production.example`:

```bash
docker compose -f docker-compose.prod.yml up -d --build
docker compose -f docker-compose.prod.yml run --rm api node dist/platform/db/migrate.js
```

Caddy gets TLS certificates for both domains automatically. Sized for a 2 GB
instance: a Hostinger KVM 2, an AWS `t4g.small` (~$12/month), a Hetzner CX22
(~EUR 4).

**`PUBLIC_SITE_URL` and `PUBLIC_CONSOLE_URL` are build arguments**, not runtime
configuration. Next and Vite both inline their public env vars into the client
bundle, so changing either means `--build`, not a restart. The storefront
refuses to build without the first one rather than silently shipping a page
whose waiting-list field cannot reach an API.

### Memory budget

| Service | Limit | Notes |
|---|---|---|
| postgres | 512M | |
| api | 384M | |
| storefront | 384M | Next.js standalone output |
| worker | 256M | |
| redis | 192M | capped at 128M of data |
| edge | 128M | Caddy + the console as static files |
| **Total** | **~1.9 GB** | fits a 2 GB instance |

### Choices that keep the bill down

- **The console is static files inside the Caddy image.** 232 KB, no Node
  process, no container of its own.
- **No load balancer.** Caddy terminates TLS on the box. An ALB alone would cost
  more than the whole server.
- **Postgres full-text search**, not OpenSearch or a managed search service.
- **Images via MinIO on the same box, or Cloudflare R2.** R2 charges nothing for
  egress, where CloudFront is usually the line item that grows fastest.
- **Postgres and Redis in containers**, not RDS and ElastiCache — that choice
  alone is the difference between ~$18 and ~$45 a month.
- **`pnpm deploy` runtime images**: 297 MB for the API rather than 744 MB, so
  deploys are quick and disk stays small.

### Scaling, when the time comes

Nothing in the application code assumes one box. Each step below is
configuration only:

1. **More traffic, same box.** Raise `deploy.replicas` on `api`; Caddy
   round-robins. The API holds no session state — JWTs are in cookies.
2. **Database outgrows the box.** Point `DATABASE_URL` at RDS and delete the
   postgres service. No code change.
3. **Queue outgrows the box.** Point `REDIS_URL` at ElastiCache, delete the
   redis service.
4. **Workers become the bottleneck.** Run `worker` on its own instance. The
   outbox relay already claims rows with `FOR UPDATE SKIP LOCKED`, so several
   relays can run at once without double-publishing.
5. **A module becomes its own service.** Because modules own their schema and
   talk through events, lifting one out means giving it its own deployment and
   its own database connection — not rewriting its callers.

The thing that would have blocked all of this is shared mutable state inside
the API process. There isn't any: state lives in Postgres, queues in Redis, and
everything between modules moves as events.
