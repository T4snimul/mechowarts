CREATE TABLE "memories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"series_code" varchar(2) NOT NULL,
	"roll" varchar(7) NOT NULL,
	"caption" varchar(140) DEFAULT '' NOT NULL,
	"taken_on" date NOT NULL,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"blur" text NOT NULL,
	"bytes" integer NOT NULL,
	"small" "bytea" NOT NULL,
	"large" "bytea" NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"version" integer DEFAULT 1 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workplaces" (
	"roll" varchar(7) PRIMARY KEY NOT NULL,
	"name" varchar(100) NOT NULL,
	"company" varchar(100) NOT NULL,
	"job" varchar(100) DEFAULT '' NOT NULL,
	"city" varchar(100) NOT NULL,
	"country" varchar(60) NOT NULL,
	"lat" double precision NOT NULL,
	"lng" double precision NOT NULL,
	"saved_by" varchar(7) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	"version" integer DEFAULT 1 NOT NULL,
	CONSTRAINT "workplace_roll_format" CHECK ("workplaces"."roll" ~ '^[0-9]{2}08[0-9]{3}$'),
	CONSTRAINT "workplace_on_earth" CHECK ("workplaces"."lat" between -90 and 90 and "workplaces"."lng" between -180 and 180)
);
--> statement-breakpoint
ALTER TABLE "series" ADD COLUMN "graduated" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "memories" ADD CONSTRAINT "memories_series_code_series_code_fk" FOREIGN KEY ("series_code") REFERENCES "public"."series"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "memories_series_idx" ON "memories" USING btree ("series_code","taken_on");