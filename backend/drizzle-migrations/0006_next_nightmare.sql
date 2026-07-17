ALTER TABLE "contactUser" RENAME TO "contact_user";--> statement-breakpoint
ALTER TABLE "contact_user" DROP CONSTRAINT "contactUser_userId_user_id_fk";
--> statement-breakpoint
ALTER TABLE "contact_user" DROP CONSTRAINT "contactUser_contactId_contact_id_fk";
--> statement-breakpoint
ALTER TABLE "contact_user" ADD CONSTRAINT "contact_user_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contact_user" ADD CONSTRAINT "contact_user_contactId_contact_id_fk" FOREIGN KEY ("contactId") REFERENCES "public"."contact"("id") ON DELETE cascade ON UPDATE no action;