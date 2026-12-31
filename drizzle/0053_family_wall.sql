CREATE TABLE "blood_donors" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid,
	"roll" varchar(7) NOT NULL,
	"state" text DEFAULT 'waiting' NOT NULL,
	"xp" integer DEFAULT 0 NOT NULL,
	"done_at" timestamp with time zone,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "blood_donor_once" UNIQUE("post_id","roll"),
	CONSTRAINT "blood_donor_state" CHECK ("blood_donors"."state" in ('waiting','accepted','declined','done')),
	CONSTRAINT "blood_donor_done" CHECK (("blood_donors"."state" = 'done') = ("blood_donors"."done_at" is not null) and ("blood_donors"."state" = 'done' or ("blood_donors"."post_id" is not null and "blood_donors"."xp" = 0)))
);
--> statement-breakpoint
CREATE TABLE "storage_settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"free_mb" integer DEFAULT 25 NOT NULL,
	"pack_mb" integer DEFAULT 500 NOT NULL,
	"pack_price" integer DEFAULT 100 NOT NULL,
	CONSTRAINT "storage_settings_one" CHECK ("storage_settings"."id" = 1),
	CONSTRAINT "storage_settings_range" CHECK ("storage_settings"."free_mb" between 1 and 10000 and "storage_settings"."pack_mb" between 1 and 100000 and "storage_settings"."pack_price" between 1 and 100000)
);
--> statement-breakpoint
CREATE TABLE "wall_photos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"post_id" uuid,
	"roll" varchar(7) NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"blur" text NOT NULL,
	"bytes" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "wall_posts" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"roll" varchar(7) NOT NULL,
	"body" text DEFAULT '' NOT NULL,
	"blood_group" varchar(3),
	"donors" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "wall_post_length" CHECK (char_length("wall_posts"."body") <= 2000),
	CONSTRAINT "wall_post_blood" CHECK (("wall_posts"."blood_group" is null) = ("wall_posts"."donors" is null) and "wall_posts"."blood_group" in ('A+','A-','B+','B-','AB+','AB-','O+','O-') and "wall_posts"."donors" between 1 and 10)
);
--> statement-breakpoint
DROP VIEW "public"."xp_daily";--> statement-breakpoint
ALTER TABLE "donations" DROP CONSTRAINT "one_purchase";--> statement-breakpoint
ALTER TABLE "donations" ADD COLUMN "storage_mb" integer;--> statement-breakpoint
ALTER TABLE "blood_donors" ADD CONSTRAINT "blood_donors_post_id_wall_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."wall_posts"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "wall_photos" ADD CONSTRAINT "wall_photos_post_id_wall_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."wall_posts"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "blood_donors_roll" ON "blood_donors" USING btree ("roll");--> statement-breakpoint
CREATE INDEX "wall_photos_post" ON "wall_photos" USING btree ("post_id");--> statement-breakpoint
CREATE INDEX "wall_photos_roll" ON "wall_photos" USING btree ("roll");--> statement-breakpoint
CREATE INDEX "wall_posts_newest" ON "wall_posts" USING btree ("created_at");--> statement-breakpoint
CREATE INDEX "wall_posts_roll" ON "wall_posts" USING btree ("roll");--> statement-breakpoint
CREATE UNIQUE INDEX "one_storage_payment" ON "donations" USING btree ("roll") WHERE "donations"."storage_mb" is not null and "donations"."state" = 'waiting';--> statement-breakpoint
ALTER TABLE "donations" ADD CONSTRAINT "donation_storage" CHECK ("donations"."storage_mb" > 0);--> statement-breakpoint
ALTER TABLE "donations" ADD CONSTRAINT "one_purchase" CHECK (num_nonnulls("donations"."course_code", "donations"."semester", "donations"."storage_mb") <= 1);--> statement-breakpoint
CREATE VIEW "public"."xp_daily" AS (
  with days as not materialized (
    select roll, (ends_at at time zone 'Asia/Dhaka')::date as day, sum(minutes)::int as minutes
    from focus_sessions where ends_at <= now() and not manual group by 1, 2
  )
  select roll, day, 'focus' as source, least(120, minutes) as amount from days
  union all
  select roll, day, 'steady', 50 from (
    select roll, day, row_number() over (
      partition by roll, day - (extract(dow from day)::int + 1) % 7 order by day
    ) as nth from days
  ) numbered where nth = 4
  union all
  select roll, earned_on, 'topic', 10 * count(*)::int from topic_xp group by 1, 2
  union all
  select roll, earned_on, 'lesson', sum(case step when 'watch' then 10 else 20 end)::int
  from lesson_steps group by 1, 2
  union all
  select roll, done_on, 'lesson', 5 * count(*)::int from lesson_reviews group by 1, 2
  union all
  select e.roll, c.day, 'championship', e.xp
  from championship_entries e join championships c on c.id = e.championship_id
  where e.xp > 0
  union all
  select roll, earned_on, 'cgpa', xp from semester_results where xp > 0
  union all
  select r.roll, (r.closed_at at time zone 'Asia/Dhaka')::date, 'report', least(75, 15 * count(*)::int)
  from question_reports r join question_fixes f on f.id = r.fix_id
  where f.undone_at is null and f.roll <> r.roll group by 1, 2
  union all
  select roll, (created_at at time zone 'Asia/Dhaka')::date, 'fix', least(150, 30 * count(*)::int)
  from question_fixes where earns and undone_at is null group by 1, 2
  union all
  select roll, (done_at at time zone 'Asia/Dhaka')::date, 'blood', sum(xp)::int
  from blood_donors where xp > 0 group by 1, 2);