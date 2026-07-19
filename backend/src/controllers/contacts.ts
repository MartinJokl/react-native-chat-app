import type { Request, Response } from "express";
import db from "../db/db.ts";
import { contact, contactUser, message } from "../db/schema/schema.ts";
import { user as userTable } from '../db/schema/auth-schema.ts'
import { and, eq, exists, gte, ne } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { FullContactResponseBody, FullContactsResponseBody } from "../types/responses/full-contacts-body.ts";
import BadRequestError from "../errors/bad-request.ts";
import NotFoundError from "../errors/not-found.ts";
import type { UpdateContactRequestBody } from "../types/requests/update-contact-body.ts";
import type { IdParams } from "../types/requests/id-params.ts";
import { sendContactInfoChange } from "../ws/messages.ts";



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
        displayname: userTable.name,
        blocked: otherContactUser.blocked
      },
      newMessageCount: db.$count(message, 
        and(
          eq(contact.id, message.contactId),
          gte(message.createdAt, contactUser.lastViewed)
        )
      )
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
    .innerJoin(userTable, eq(otherContactUser.userId, userTable.id))

  res.status(200).json(response);
}

export async function getContact(req: Request<IdParams>, res: Response<FullContactResponseBody>) {
  const user = req.user;
  const contactId = Number(req.params.id);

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
        displayname: userTable.name,
        blocked: otherContactUser.blocked
      }
    })
    .from(contactUser)
    .where(
      and(
        ne(otherContactUser.userId, user.id),
        eq(contactUser.userId, user.id),
        eq(contact.id, contactId)
      )
    )
    .innerJoin(contact, eq(contactUser.contactId, contact.id))
    .innerJoin(otherContactUser, eq(contact.id, otherContactUser.contactId))
    .innerJoin(userTable, eq(otherContactUser.userId, userTable.id));

  if (response.length !== 1) {
    throw new NotFoundError('Contact was not found');
  }

  res.status(200).json(response[0]);
}

export async function updateContact(req: Request<IdParams, {}, UpdateContactRequestBody>, res: Response) {
  const user = req.user;
  const contactId = Number(req.params.id);

  const myNewInfo = req.body.myInfo;
  const newContactInfo = req.body.contact;
  if (myNewInfo && (myNewInfo.blocked !== undefined || myNewInfo.customName !== undefined)) {
    const success = (await db
      .update(contactUser)
      .set({ 
        ...(myNewInfo.blocked !== undefined ? { blocked: myNewInfo.blocked } : {}), 
        ...(myNewInfo.customName !== undefined ? { customName: myNewInfo.customName } : {})
      })
      .where(
        and (
          eq(contactUser.userId, user.id),
          eq(contactUser.contactId, contactId)
        )
      )
      .returning())
      .length === 1;
    
    if (!success) {
      throw new BadRequestError("You messed up");
    }
    
    if (myNewInfo.blocked !== undefined) {
      const [inserted] = await db
        .insert(message)
        .values({
          contactId: contactId,
          content: `${user.name} ${myNewInfo.blocked ? 'blocked' : 'unblocked'} this chat`,
        })
        .returning();

      await sendContactInfoChange(inserted.content, contactId, inserted.createdAt, inserted.id);
    }
  }
  if (newContactInfo && newContactInfo.backgroundColor) {
    const success = (await db
      .update(contact)
      .set({ 
        backgroundColor: newContactInfo.backgroundColor
      })
      .from(contactUser)
      .where(
        and(
          eq(contact.id, contactId),
          eq(contactUser.contactId, contactId),
          eq(contactUser.userId, user.id)
        )
      )
      .returning())
      .length === 1;
    
    if (!success) {
      throw new BadRequestError("You messed up");
    }
  
    const [inserted] = await db
      .insert(message)
      .values({
        contactId: contactId,
        content: `${user.name} changed the background color`,
      })
      .returning();
    
    await sendContactInfoChange(inserted.content, contactId, inserted.createdAt, inserted.id);
  }

  res.status(204).send();
}

export async function deleteContact(req: Request<IdParams>, res: Response) {
  const user = req.user;
  const contactId = Number(req.params.id);

  await db
    .delete(contact)
    .where(
      and(
        eq(contact.id, contactId),
        exists(db
          .select()
          .from(contactUser)
          .where(
            and(
              eq(contactUser.contactId, contactId),
              eq(contactUser.userId, user.id)
            )
          )
        )
      )
    );
  

  res.status(204).send();
}