ALTER TABLE "memories" ALTER COLUMN "small" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "memories" ALTER COLUMN "large" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "note_pages" ALTER COLUMN "data" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "question_figures" ALTER COLUMN "data" DROP NOT NULL;