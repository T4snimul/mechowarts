CREATE TABLE "course_discounts" (
	"course" varchar(24) NOT NULL,
	"code" varchar(32) NOT NULL,
	"percent" integer NOT NULL,
	CONSTRAINT "course_discounts_course_code_pk" PRIMARY KEY("course","code"),
	CONSTRAINT "discount_range" CHECK ("course_discounts"."percent" between 1 and 99)
);
--> statement-breakpoint
CREATE TABLE "course_prices" (
	"course" varchar(24) PRIMARY KEY NOT NULL,
	"amount" integer NOT NULL,
	CONSTRAINT "course_price_range" CHECK ("course_prices"."amount" between 1 and 100000)
);
--> statement-breakpoint
ALTER TABLE "donations" ADD COLUMN "course_code" varchar(24);--> statement-breakpoint
ALTER TABLE "donations" ADD COLUMN "discount" varchar(32);--> statement-breakpoint
ALTER TABLE "course_discounts" ADD CONSTRAINT "course_discounts_course_curriculum_code_fk" FOREIGN KEY ("course") REFERENCES "public"."curriculum"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "course_prices" ADD CONSTRAINT "course_prices_course_curriculum_code_fk" FOREIGN KEY ("course") REFERENCES "public"."curriculum"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "donations" ADD CONSTRAINT "donations_course_code_curriculum_code_fk" FOREIGN KEY ("course_code") REFERENCES "public"."curriculum"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "one_course_payment" ON "donations" USING btree ("roll","course_code") WHERE "donations"."course_code" is not null and "donations"."state" <> 'refused';