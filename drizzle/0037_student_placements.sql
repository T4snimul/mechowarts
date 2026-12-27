CREATE TABLE "student_placements" (
	"roll" varchar(7) PRIMARY KEY NOT NULL,
	"series_code" varchar(2) NOT NULL,
	"lab_group" "lab_group" NOT NULL,
	"assigned_by" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "student_placements_roll_format" CHECK ("student_placements"."roll" ~ '^[0-9]{2}08[0-9]{3}$'),
	CONSTRAINT "student_placements_group_known" CHECK ("student_placements"."lab_group" in ('first', 'second'))
);
--> statement-breakpoint
ALTER TABLE "student_placements" ADD CONSTRAINT "student_placements_series_code_series_code_fk" FOREIGN KEY ("series_code") REFERENCES "public"."series"("code") ON DELETE no action ON UPDATE no action;