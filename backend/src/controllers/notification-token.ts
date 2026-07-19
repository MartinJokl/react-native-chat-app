import type { Request, Response } from "express";
import type { NotificationTokenRequestBody } from "../types/requests/notification-token-body.ts";
import db from "../db/db.ts";
import { notificationPushToken } from "../db/schema/schema.ts";
import type { IdParams } from "../types/requests/id-params.ts";
import { and, eq } from "drizzle-orm";
import type { IdNumberParams } from "../types/requests/id-number-params.ts";
import type { IdResponseBody } from "../types/responses/id-body.ts";


export async function createNotificationToken(req: Request<{}, {}, NotificationTokenRequestBody>, res: Response<IdResponseBody>) {
  const token = req.body.token;
  const platform = req.body.platform;
  const user = req.user;

  const [inserted] = await db
    .insert(notificationPushToken)
    .values({
      userId: user.id,
      platform,
      token
    })
    .onConflictDoUpdate({ 
      target: notificationPushToken.token, 
      set: { 
        userId: user.id,
        platform
      } 
    })
    .returning();
  
  res.status(201).json({
    id: inserted.id
  });
}
export async function deleteNotificationToken(req: Request<IdParams>, res: Response) {
  const user = req.user;
  const token = req.params.id;

  await db
    .delete(notificationPushToken)
    .where(
      and(
        eq(notificationPushToken.token, token),
        eq(notificationPushToken.userId, user.id)
      )
    );
  
  res.status(204).send();
}
export async function updateNotificationToken(req: Request<IdNumberParams, {}, NotificationTokenRequestBody>, res: Response) {
  const user = req.user;
  const id = req.params.id;
  const token = req.body.token;

  await db
    .update(notificationPushToken)
    .set({
      token
    })
    .where(
      and(
        eq(notificationPushToken.id, id),
        eq(notificationPushToken.userId, user.id)
      )
    );
  
  res.status(204).send();
}