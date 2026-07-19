CREATE TYPE "public"."notification-platform" AS ENUM('android', 'ios');--> statement-breakpoint
ALTER TABLE "notification_push_token" ADD COLUMN "platform" "notification-platform" NOT NULL;