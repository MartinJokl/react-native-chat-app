import type { Request, Response } from "express";
import db from "../db/db.ts";
import { wsAuthTicket } from "../db/schema/schema.ts";
import BadRequestError from "../errors/bad-request.ts";
import type { WsAuthTicketResponseBody } from "../types/responses/ws-auth-ticket-body.ts";

function generateRandomUnguessableString(): string {
  const charOptions = 'abcdefghijklmnopqrstuvwxyz123456' // 32 jich je

  // chci 120 bitu entropy, pouziva to 5 z kazdyho 5 * 24 = 120
  const bytes = new Uint8Array(24);
  crypto.getRandomValues(bytes);

  let result: string = ''
  for (const byte of bytes) {
    result += charOptions[byte >> 3]
  }
  return result;
}

export async function createWsAuthTicket(req: Request, res: Response<WsAuthTicketResponseBody>) {
  const user = req.user;

  if (!req.ip) {  // i think it can not happen
    throw new BadRequestError('You have to have an ip');
  }
  const userIp = req.ip

  const randomString = generateRandomUnguessableString();

  await db
    .insert(wsAuthTicket)
    .values({
      id: randomString,
      userIp,
      userId: user.id
    });
  
  res.status(201).json({ ticket: randomString })
}