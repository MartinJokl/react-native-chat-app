import { WebSocketServer, type RawData } from "ws";
import type UserWebSocket from "../types/ws/user-web-socket.ts";
import type { ClientWsMessage, ClientWsMessageMessage, ServerWsMessage } from "../types/ws/ws-message.ts";
import db from "../db/db.ts";
import { contactUser as contactUserTable, message as messageTable } from "../db/schema/schema.ts";
import { and, eq } from "drizzle-orm";

const wss = new WebSocketServer<typeof UserWebSocket>({ noServer: true });

export async function sendContactInfoChange(content: string, contact: number, createdAt: Date, id: number) {
  const contactUsers = await db
    .select()
    .from(contactUserTable)
    .where(
      and(
        eq(contactUserTable.contactId, contact)
      )
    );
  
  wss.clients.forEach(ws => {
    if (contactUsers.find(contactUser => contactUser.userId === ws.userId)) {
      const toSend: ServerWsMessage = {
        type: 'contact-change',
        contact,
        content,
        createdAt,
        id
      }
      ws.send(JSON.stringify(toSend));
    }
  });
}

async function onMessage(message: ClientWsMessageMessage, senderWs: UserWebSocket) {
  const contactUsers = await db  
    .select()
    .from(contactUserTable)
    .where(
      and(
        eq(contactUserTable.contactId, message.contact)
      )
    );
  if (!contactUsers.find(contactUser => contactUser.userId === senderWs.userId)) {
    return;
  }
  if (contactUsers.find(contactUser => contactUser.blocked)) {
    return;
  }
  
  const [savedMsg] = await db  
    .insert(messageTable)
    .values({
      contactId: message.contact,
      senderId: senderWs.userId,
      content: message.content
    })
    .returning();

  wss.clients.forEach(ws => {
    if (ws.userId === senderWs.userId) {
      const toSend: ServerWsMessage = {
        type: "sent",
        contact: message.contact,
        tempId: message.tempId,
        id: savedMsg.id
      }
      ws.send(JSON.stringify(toSend))
    }
    else if (contactUsers.find(contactUser => contactUser.userId === ws.userId)) {
      const toSend: ServerWsMessage = {
        type: 'msg',
        sender: senderWs.userId,
        contact: message.contact,
        content: message.content,
        id: savedMsg.id,
        createdAt: savedMsg.createdAt
      }
      ws.send(JSON.stringify(toSend));
    }
  });

}


wss.on('connection', (ws: UserWebSocket) => {
  ws.on('error', console.error);

  ws.on('message', (data: RawData) => {
    const message: ClientWsMessage = JSON.parse(data.toString());
    if (message.type === 'pong') {
      ws.isAlive = true;
    }
    else if (message.type === "msg") {
      onMessage(message, ws);
    }

  });
});

const pingMessage: string = JSON.stringify({ type: 'ping' });
const pingInterval = setInterval(() => {
  wss.clients.forEach((ws) => {
    if (!ws.isAlive) return ws.terminate();

    ws.isAlive = false;
    ws.send(pingMessage);
  });
}, 30_000);

wss.on('close', () => {
  clearInterval(pingInterval);
});

export default wss;