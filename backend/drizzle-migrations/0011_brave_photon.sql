CREATE TABLE "notification_push_token" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"token" text NOT NULL,
	CONSTRAINT "notification_push_token_token_unique" UNIQUE("token")
);
--> statement-breakpoint
ALTER TABLE "notification_push_token" ADD CONSTRAINT "notification_push_token_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;