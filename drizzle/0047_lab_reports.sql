CREATE TABLE "private_submissions" (
	"user_id" text NOT NULL,
	"course_id" uuid NOT NULL,
	"item" text NOT NULL,
	CONSTRAINT "private_submissions_user_id_course_id_item_pk" PRIMARY KEY("user_id","course_id","item")
);
--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "lab" text;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "lab_group" "lab_group";--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "at_next_lab" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "submissions" ADD COLUMN "removed" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "private_submissions" ADD CONSTRAINT "private_submissions_course_id_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."courses"("id") ON DELETE cascade ON UPDATE no action;