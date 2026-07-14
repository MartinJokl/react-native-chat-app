CREATE TABLE "contact" (
	"id" serial PRIMARY KEY NOT NULL,
	"backgroundColor" varchar(6) DEFAULT '000000' NOT NULL
);
--> statement-breakpoint
CREATE TABLE "contactUser" (
	"id" serial PRIMARY KEY NOT NULL,
	"userId" text NOT NULL,
	"contactId" integer NOT NULL,
	"blocked" boolean DEFAULT false NOT NULL,
	"customName" text
);
--> statement-breakpoint
ALTER TABLE "contactUser" ADD CONSTRAINT "contactUser_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contactUser" ADD CONSTRAINT "contactUser_contactId_contact_id_fk" FOREIGN KEY ("contactId") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;