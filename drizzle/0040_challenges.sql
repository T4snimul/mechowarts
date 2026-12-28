CREATE TABLE "challenge_players" (
	"challenge_id" uuid NOT NULL,
	"roll" varchar(7) NOT NULL,
	"test_id" uuid,
	"declined_at" timestamp with time zone,
	CONSTRAINT "challenge_players_challenge_id_roll_pk" PRIMARY KEY("challenge_id","roll"),
	CONSTRAINT "challenge_test" UNIQUE("test_id")
);
--> statement-breakpoint
CREATE TABLE "challenges" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"roll" varchar(7) NOT NULL,
	"course_code" varchar(24) NOT NULL,
	"topics" jsonb NOT NULL,
	"questions" jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"closes_at" timestamp with time zone NOT NULL,
	"settled_at" timestamp with time zone
);
--> statement-breakpoint
ALTER TABLE "challenge_players" ADD CONSTRAINT "challenge_players_challenge_id_challenges_id_fk" FOREIGN KEY ("challenge_id") REFERENCES "public"."challenges"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "challenge_players" ADD CONSTRAINT "challenge_players_test_id_mock_tests_id_fk" FOREIGN KEY ("test_id") REFERENCES "public"."mock_tests"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "challenges" ADD CONSTRAINT "challenges_course_code_curriculum_code_fk" FOREIGN KEY ("course_code") REFERENCES "public"."curriculum"("code") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "challenge_player" ON "challenge_players" USING btree ("roll");--> statement-breakpoint
CREATE INDEX "challenge_sender" ON "challenges" USING btree ("roll","created_at");