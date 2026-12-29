CREATE TYPE "public"."donation_state" AS ENUM('waiting', 'verified', 'refused');--> statement-breakpoint
CREATE TABLE "bkash_messages" (
	"trx_id" varchar(12) PRIMARY KEY NOT NULL,
	"poisha" integer NOT NULL,
	"phone" varchar(4) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "donation_costs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"upgrade" varchar(20) NOT NULL,
	"amount" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "donation_cost_amount" CHECK ("donation_costs"."amount" > 0)
);
--> statement-breakpoint
CREATE TABLE "donation_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"number" varchar(11),
	"secret_hash" varchar(64),
	"secret_end" varchar(4),
	"heard_at" timestamp with time zone,
	CONSTRAINT "donation_settings_one" CHECK ("donation_settings"."id" = 1)
);
--> statement-breakpoint
CREATE TABLE "donation_votes" (
	"roll" varchar(7) PRIMARY KEY NOT NULL,
	"upgrade" varchar(20) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "donations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"roll" varchar(7) NOT NULL,
	"amount" integer NOT NULL,
	"trx_id" varchar(12) NOT NULL,
	"hidden" boolean DEFAULT false NOT NULL,
	"state" "donation_state" DEFAULT 'waiting' NOT NULL,
	"decided_by" varchar(7),
	"decided_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "donation_amount" CHECK ("donations"."amount" between 1 and 100000)
);
--> statement-breakpoint
CREATE UNIQUE INDEX "donations_trx_idx" ON "donations" USING btree ("trx_id") WHERE "donations"."state" <> 'refused';--> statement-breakpoint
CREATE INDEX "donations_roll_idx" ON "donations" USING btree ("roll");