import { eq, inArray, sql } from "drizzle-orm";
import db from "../db/db.ts";
import { contactUser } from "../db/schema/schema.ts";


export default async function updateLastViewed(contactUserIds: number[]) {
  await db
    .update(contactUser)
    .set({
      lastViewed: sql`NOW()`
    })
    .where(
      inArray(contactUser.id, contactUserIds)
    );
}