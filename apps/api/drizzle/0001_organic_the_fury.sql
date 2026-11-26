ALTER TABLE "waitlist"."leads" ALTER COLUMN "name" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "waitlist"."leads" ALTER COLUMN "email" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "waitlist"."leads" ALTER COLUMN "phone" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "waitlist"."leads" ALTER COLUMN "status" SET DEFAULT 'subscribed';--> statement-breakpoint
ALTER TABLE "waitlist"."leads" DROP COLUMN "verified_at";--> statement-breakpoint
-- The waiting list no longer verifies a contact with a one-time code, so the
-- old 'pending' / 'verified' pair collapses into one state.
UPDATE "waitlist"."leads" SET "status" = 'subscribed' WHERE "status" IN ('pending', 'verified');
