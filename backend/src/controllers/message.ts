import type { Request, Response } from "express";
import type { IdParams } from "../types/requests/id-params.ts";
import type { MessagesRequestQuery } from "../types/requests/messages-query.ts";
import db from "../db/db.ts";
import { contactUser, message } from "../db/schema/schema.ts";
import { eq, and, desc } from "drizzle-orm";
import type { IdNumberParams } from "../types/requests/id-number-params.ts";
import UnauthorizedError from "../errors/unauthorized.ts";
import type { MessageResponseBody } from "../types/responses/message-body.ts";



export async function getMessages(req: Request<IdNumberParams, {}, {}, MessagesRequestQuery>, res: Response<MessageResponseBody>) {
  const user = req.user;

  const contactId = req.params.id;
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 30);
  const offset = (page - 1) * limit;

  const hasAccess: boolean = (await db
    .select()
    .from(contactUser)
    .where(
      and(
        eq(contactUser.contactId, contactId),
        eq(contactUser.userId, user.id)
      )
    )
    .limit(1))
    .length === 1;

  if (!hasAccess) {
    throw new UnauthorizedError("You do not have access to this contact");
  }

  const response = await db
    .select({
      content: message.content,
      sender: message.senderId,
      id: message.id,
      createdAt: message.createdAt
    })
    .from(message)
    .where(
      eq(message.contactId, contactId),
    )
    .orderBy(desc(message.createdAt))
    .offset(offset)
    .limit(limit);

  console.log(db
    .select({
      content: message.content,
      sender: message.senderId,
      id: message.id,
      createdAt: message.createdAt
    })
    .from(message)
    .where(
      eq(message.contactId, contactId),
    )
    .orderBy(desc(message.createdAt))
    .offset(offset)
    .limit(limit)
    .toSQL());

  res.status(200).json(response.toReversed());
}