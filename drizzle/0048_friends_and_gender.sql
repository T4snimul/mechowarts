CREATE TABLE "friendships" (
	"from_roll" varchar(7) NOT NULL,
	"to_roll" varchar(7) NOT NULL,
	"state" text DEFAULT 'sent' NOT NULL,
	"withdrawn" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "friendships_from_roll_to_roll_pk" PRIMARY KEY("from_roll","to_roll"),
	CONSTRAINT "friendships_two" CHECK ("friendships"."from_roll" <> "friendships"."to_roll"),
	CONSTRAINT "friendships_state" CHECK ("friendships"."state" in ('sent','accepted','declined'))
);
--> statement-breakpoint
ALTER TABLE "roll_accounts" ADD COLUMN "gender" text;--> statement-breakpoint
CREATE UNIQUE INDEX "friendships_pair" ON "friendships" USING btree (least("from_roll", "to_roll"),greatest("from_roll", "to_roll"));--> statement-breakpoint
CREATE INDEX "friendships_to" ON "friendships" USING btree ("to_roll");--> statement-breakpoint
ALTER TABLE "roll_accounts" ADD CONSTRAINT "roll_gender" CHECK ("roll_accounts"."gender" in ('male','female'));