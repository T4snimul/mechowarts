DROP VIEW "public"."xp_daily";--> statement-breakpoint
ALTER TABLE "focus_sessions" DROP CONSTRAINT "focus_duration";--> statement-breakpoint
ALTER TABLE "focus_sessions" ADD COLUMN "manual" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "focus_sessions" ADD CONSTRAINT "focus_duration" CHECK ("focus_sessions"."minutes" between 1 and 480 and (("focus_sessions"."ends_at" is null) <> ("focus_sessions"."paused_ms" is null)));--> statement-breakpoint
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
  from question_fixes where earns and undone_at is null group by 1, 2);