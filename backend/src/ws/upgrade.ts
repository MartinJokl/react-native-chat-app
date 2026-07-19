import { IncomingMessage, Server } from "http";
import UserWebSocket from "../types/ws/user-web-socket.ts";
import type Stream from "stream";
import db from "../db/db.ts";
import { wsAuthTicket } from "../db/schema/schema.ts";
import { user as userTable } from "../db/schema/auth-schema.ts";
import { eq, sql } from "drizzle-orm";
import messageWss from './messages.ts';

function onSocketError(err: any) {
  console.error(err);
}

function handleNotAuthed(socket: Stream.Duplex) {
  console.log('Someone not authed on ws');
  socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n');
  socket.destroy();
  return;
}

async function authAndGetUser(request: IncomingMessage, authTicket: string): Promise<{ id: string, displayname: string } | null> {
  const response = await db
    .delete(wsAuthTicket)
    .where(
      eq(wsAuthTicket.id, authTicket)
    )
    .returning({
      userId: wsAuthTicket.userId,
      userIp: wsAuthTicket.userIp,
      expired: sql<boolean>`"expiresAt" < NOW()`
    });
  
  if (response.length !== 1) {
    return null;
  }
  const ticketInfo = response[0];
  if (ticketInfo.userIp !== request.socket.remoteAddress) {
    return null;
  }
  if (ticketInfo.expired) {
    return null;
  }

  const [user] = await db
    .select({
      displayname: userTable.name
    })
    .from(userTable)
    .where(
      eq(userTable.id, ticketInfo.userId)
    )

  return {
    id: ticketInfo.userId,
    displayname: user.displayname
  };
}

export default function handleUpgrades(server: Server) {

  server.on('upgrade', async (request, socket, head) => {
    socket.on('error', onSocketError);
    
    const url = new URL(`${process.env.BASE_URL}${request.url}`);
    const contactId = url.pathname.substring(1);
    const authTicket = url.searchParams.get('authTicket');
    if (!authTicket) {
      handleNotAuthed(socket);
      return;
    }
    const user = await authAndGetUser(request, authTicket)
    if (!user) {
      handleNotAuthed(socket);
      return;
    }

    socket.removeListener('error', onSocketError);

    messageWss.handleUpgrade(request, socket, head, (ws: UserWebSocket) => {
      ws.user = {
        id: user.id,
        displayname: user.displayname
      }
      ws.isAlive = true;
      ws.contactId = Number(contactId);
      messageWss.emit('connection', ws, request);
    });
  });
}