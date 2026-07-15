import type { Request, Response } from "express";
import db from "../db/db.ts";
import { contact, contactUser } from "../db/schema/schema.ts";
import { user as userTable } from '../db/schema/auth-schema.ts'
import { and, eq, ne } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { FullContactsResponseBody } from "../types/responses/full-contacts-body.ts";



export async function getAllContacts(req: Request, res: Response<FullContactsResponseBody>) {
  const user = req.user;
  

  const otherContactUser = alias(contactUser, "otherContactUser");
  const response = await db
    .select({
      myInfo: {
        id: contactUser.id,
        blocked: contactUser.blocked,
        customName: contactUser.customName
      },
      contact: {
        id: contact.id,
        backgroundColor: contact.backgroundColor
      },
      otherUser: {
        username: userTable.username,
        displayname: userTable.name
      }
    })
    .from(contactUser)
    .where(
      and(
        ne(otherContactUser.userId, user.id),
        eq(contactUser.userId, user.id)
      )
    )
    .innerJoin(contact, eq(contactUser.contactId, contact.id))
    .innerJoin(otherContactUser, eq(contact.id, otherContactUser.contactId))
    .innerJoin(userTable, eq(otherContactUser.userId, userTable.id));

  res.status(200).json(response);
}