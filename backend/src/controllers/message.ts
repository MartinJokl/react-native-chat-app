import type { Request, Response } from "express";
import type { MessagesRequestQuery } from "../types/requests/messages-query.ts";
import db from "../db/db.ts";
import { contactUser as contactUserTable, message } from "../db/schema/schema.ts";
import { eq, and, desc, lt } from "drizzle-orm";
import type { IdParams } from "../types/requests/id-params.ts";
import UnauthorizedError from "../errors/unauthorized.ts";
import type { MessageResponseBody } from "../types/responses/message-body.ts";
import updateLastViewed from "../utils/update-last-viewed.ts";



export async function getMessages(req: Request<IdParams, {}, {}, MessagesRequestQuery>, res: Response<MessageResponseBody>) {
  const user = req.user;

  const contactId = Number(req.params.id);
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 30);
  const offset = (page - 1) * limit;
  const upto = new Date(Number(req.query.upto ?? Date.now()));

  const contactUser = await db
    .select()
    .from(contactUserTable)
    .where(
      and(
        eq(contactUserTable.contactId, contactId),
        eq(contactUserTable.userId, user.id)
      )
    )
    .limit(1);

  if (contactUser.length !== 1) {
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
      and(
        eq(message.contactId, contactId),
        lt(message.createdAt, upto)
      )
    )
    .orderBy(desc(message.createdAt))
    .offset(offset)
    .limit(limit + 1);

  updateLastViewed([contactUser[0].id]);

  res.status(200).json({
    messages: response.slice(0, limit),
    hasNextPage: response.length > limit
  });
}