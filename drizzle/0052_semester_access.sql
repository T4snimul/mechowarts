CREATE TABLE "course_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"per_credit" integer DEFAULT 100 NOT NULL,
	"semester_percent" integer DEFAULT 20 NOT NULL,
	"free_theory" integer DEFAULT 5 NOT NULL,
	"free_lab" integer DEFAULT 2 NOT NULL,
	"free_small_lab" integer DEFAULT 1 NOT NULL,
	"free_questions" integer DEFAULT 10 NOT NULL,
	CONSTRAINT "course_settings_one" CHECK ("course_settings"."id" = 1),
	CONSTRAINT "course_settings_range" CHECK ("course_settings"."per_credit" between 1 and 10000 and "course_settings"."semester_percent" between 0 and 99 and "course_settings"."free_theory" between 1 and 1000 and "course_settings"."free_lab" between 1 and 1000 and "course_settings"."free_small_lab" between 1 and 1000 and "course_settings"."free_questions" between 1 and 1000)
);
--> statement-breakpoint
CREATE TABLE "semester_discounts" (
	"level" varchar(3) PRIMARY KEY NOT NULL,
	"percent" integer NOT NULL,
	CONSTRAINT "semester_discount_range" CHECK ("semester_discounts"."percent" between 0 and 99)
);
--> statement-breakpoint
ALTER TABLE "donations" ADD COLUMN "semester" varchar(3);--> statement-breakpoint
CREATE UNIQUE INDEX "one_semester_payment" ON "donations" USING btree ("roll","semester") WHERE "donations"."semester" is not null and "donations"."state" <> 'refused';--> statement-breakpoint
ALTER TABLE "donations" ADD CONSTRAINT "one_purchase" CHECK ("donations"."course_code" is null or "donations"."semester" is null);