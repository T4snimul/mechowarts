ALTER TABLE "focus_sessions" DROP CONSTRAINT "focus_duration";--> statement-breakpoint
ALTER TABLE "focus_sessions" ADD COLUMN "open" boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE "focus_sessions" ADD CONSTRAINT "focus_duration" CHECK ("focus_sessions"."minutes" between 5 and 50 and (("focus_sessions"."ends_at" is null) <> ("focus_sessions"."paused_ms" is null)));