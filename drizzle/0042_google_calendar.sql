CREATE TABLE "google_calendar_people" (
	"roll" varchar(7) PRIMARY KEY NOT NULL,
	"email" varchar(254),
	"shared_email" varchar(254),
	"shared_calendar_id" text,
	"retry_at" timestamp with time zone,
	"problem" varchar(12),
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "google_people_roll_format" CHECK ("google_calendar_people"."roll" ~ '^[0-9]{2}08[0-9]{3}$')
);
--> statement-breakpoint
CREATE TABLE "google_calendars" (
	"series_code" varchar(2) NOT NULL,
	"lab_group" "lab_group" NOT NULL,
	"calendar_id" text,
	"semester_id" uuid,
	"semester_version" integer,
	"synced_at" timestamp with time zone,
	"busy_until" timestamp with time zone,
	"retry_at" timestamp with time zone,
	"problem" varchar(12),
	CONSTRAINT "google_calendars_series_code_lab_group_pk" PRIMARY KEY("series_code","lab_group"),
	CONSTRAINT "google_calendars_group_known" CHECK ("google_calendars"."lab_group" in ('first', 'second'))
);
--> statement-breakpoint
ALTER TABLE "google_calendars" ADD CONSTRAINT "google_calendars_series_code_series_code_fk" FOREIGN KEY ("series_code") REFERENCES "public"."series"("code") ON DELETE cascade ON UPDATE no action;