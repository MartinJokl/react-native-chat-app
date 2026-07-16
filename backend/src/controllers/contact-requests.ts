import type { Request, Response } from "express";
import db from "../db/db.ts";
import { contact, contactUser, request } from "../db/schema/schema.ts";
import { user as userTable } from "../db/schema/auth-schema.ts";
import { and, eq, or } from "drizzle-orm";
import NotFoundError from "../errors/not-found.ts";
import type { IdParams } from "../types/requests/id-params.ts";
import BadRequestError from "../errors/bad-request.ts";
import type { ContactRequestRequestBody } from "../types/requests/contact-request-body.ts";
import type { ContactRequestsResponseBody } from "../types/responses/contact-requests-body.ts";
import type { ContactResponseBody } from "../types/responses/contact-body.ts";
import type { IdNumberParams } from "../types/requests/id-number-params.ts";

export async function createContactRequest(req: Request<{}, {}, ContactRequestRequestBody>, res: Response) {
  const user = req.user;

  if (!req.body || !req.body.recieverUsername)
    throw new BadRequestError("You have to enter the contacts username");
  
  const recieverUsername = req.body.recieverUsername;
  const message = req.body.message;

  const response = await db
    .select({ id: userTable.id })
    .from(userTable)
    .where(
      eq(userTable.username, recieverUsername)
    );
  if (response.length !== 1)
    throw new NotFoundError("User does not exist");

  const recieverId = response[0].id;
  if (recieverId === user.id)
    throw new BadRequestError("You can not add yourself to your contacts");

  try {
    await db
      .insert(request)
      .values({
        sender: user.id,
        reciever: recieverId,
        message
      });
  } catch {
    throw new BadRequestError("You already sent a request to this person");
  }

  return res.status(204).send();
}

export async function acceptContactRequest(req: Request<IdNumberParams, {}, {}>, res: Response<ContactResponseBody>) {
  const user = req.user;
  const contactRequestId = req.params.id;

  const deleteResponse = await db
    .delete(request)
    .where(
      and(
        eq(request.id, contactRequestId),
        eq(request.reciever, user.id)
      )
    )
    .returning({ contactRequesterId: request.sender });
  
  if (deleteResponse.length !== 1) {
    throw new BadRequestError("This contact request is either not for you or does not exist")
  }
  const contactRequesterId = deleteResponse[0].contactRequesterId;
  
  const [createdContact] = await db
    .insert(contact)
    .values({})
    .returning({ id: contact.id, backgroundColor: contact.backgroundColor });
  
  await db
    .insert(contactUser)
    .values([{
      userId: user.id,
      contactId: createdContact.id
    }, {
      userId: contactRequesterId,
      contactId: createdContact.id
    }]);

  return res.status(200).json(createdContact);
}

export async function getContactRequests(req: Request<{}, {}, {}>, res: Response<ContactRequestsResponseBody>) {
  const user = req.user;
  const fromMe = await db
    .select({
      username: userTable.username,
      displayname: userTable.name,
      requestId: request.id,
      requestMessage: request.message,
      requestCreatedAt: request.createdAt
    })
    .from(request)
    .where(
      eq(request.sender, user.id)
    )
    .innerJoin(userTable, eq(request.reciever, userTable.id));
  
  const forMe = await db
    .select({
      username: userTable.username,
      displayname: userTable.name,
      requestId: request.id,
      requestMessage: request.message,
      requestCreatedAt: request.createdAt
    })
    .from(request)
    .where(
      eq(request.reciever, user.id)
    )
    .innerJoin(userTable, eq(request.sender, userTable.id));
    
  res.status(200).json({
    fromMe,
    forMe
  });
}

export async function deleteContactRequest(req: Request<IdNumberParams, {}, {}>, res: Response) {
  const user = req.user;
  const requestId = req.params.id;
  
  await db
    .delete(request)
    .where(
      and(
        eq(request.id, requestId),
        or(
          eq(request.reciever, user.id),
          eq(request.sender, user.id)
        )
      )
    );
  
  res.status(204).send();
}