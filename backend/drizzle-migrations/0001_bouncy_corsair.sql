CREATE TABLE "request" (
	"id" serial PRIMARY KEY NOT NULL,
	"sender" text NOT NULL,
	"reciever" text NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "request" ADD CONSTRAINT "request_sender_user_id_fk" FOREIGN KEY ("sender") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "request" ADD CONSTRAINT "request_reciever_user_id_fk" FOREIGN KEY ("reciever") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;