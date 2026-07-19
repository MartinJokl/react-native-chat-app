import { WebSocketServer, type RawData } from "ws";
import type UserWebSocket from "../types/ws/user-web-socket.ts";
import type { ClientWsMessage, ClientWsMessageMessage, ServerWsMessage } from "../types/ws/ws-message.ts";
import db from "../db/db.ts";
import { contactUser as contactUserTable, message as messageTable, notificationPushToken as notificationPushTokenTable } from "../db/schema/schema.ts";
import { and, eq } from "drizzle-orm";
import sendNotification from "../notifications/android/send.ts";
import updateLastViewed from "../utils/update-last-viewed.ts";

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
  
  const recievingContactUsers: number[] = []
  wss.clients.forEach(ws => {
    const contactUser = contactUsers.find(contactUser => contactUser.userId === ws.user.id);
    if (contactUser && ws.contactId === contact) {
      console.log('in');
      const toSend: ServerWsMessage = {
        type: 'contact-change',
        content,
        createdAt,
        id
      }
      recievingContactUsers.push(contactUser.id);
      ws.send(JSON.stringify(toSend));
    }
  });
  updateLastViewed(recievingContactUsers);
}

async function onMessage(message: ClientWsMessageMessage, senderWs: UserWebSocket) {
  const contactUsers = await db  
    .select({
      userId: contactUserTable.userId,
      blocked: contactUserTable.blocked,
      customName: contactUserTable.customName,
      id: contactUserTable.id,
      notification: {
        platform: notificationPushTokenTable.platform,
        token: notificationPushTokenTable.token
      }
    })
    .from(contactUserTable)
    .where(
      and(
        eq(contactUserTable.contactId, senderWs.contactId)
      )
    )
    .leftJoin(notificationPushTokenTable, eq(contactUserTable.userId, notificationPushTokenTable.userId));

  const senderContactUser = contactUsers.find(contactUser => contactUser.userId === senderWs.user.id);
  if (!senderContactUser) {
    return;
  }
  if (contactUsers.find(contactUser => contactUser.blocked)) {
    return;
  }
  
  const [savedMsg] = await db  
    .insert(messageTable)
    .values({
      contactId: senderWs.contactId,
      senderId: senderWs.user.id,
      content: message.content
    })
    .returning();
  
  const recievingContactUsers: number[] = []
  const wsRecievers: string[] = [];
  wss.clients.forEach(ws => {
    if (ws.user.id === senderWs.user.id && ws.contactId === senderWs.contactId) {
      const toSend: ServerWsMessage = {
        type: "sent",
        tempId: message.tempId,
        id: savedMsg.id
      }
      ws.send(JSON.stringify(toSend));
      wsRecievers.push(ws.user.id);
      recievingContactUsers.push(senderContactUser.id);
      return;
    }
    const contactUser = contactUsers.find(contactUser => contactUser.userId === ws.user.id);
    if (contactUser && ws.contactId === senderWs.contactId) {
      const toSend: ServerWsMessage = {
        type: 'msg',
        sender: senderWs.user.id,
        content: message.content,
        id: savedMsg.id,
        createdAt: savedMsg.createdAt
      }
      ws.send(JSON.stringify(toSend));
      wsRecievers.push(ws.user.id);
      recievingContactUsers.push(contactUser.id);
    }
  });

  updateLastViewed(recievingContactUsers);

  for (const contactUser of contactUsers) {
    if (wsRecievers.includes(contactUser.userId))
      return;
    const title = `${contactUser.customName || senderWs.user.displayname} sent you a message`;
    const maxMessageLengthToShow = 80;
    const body = message.content.length <= maxMessageLengthToShow 
      ? message.content 
      : `${message.content.substring(0, maxMessageLengthToShow - 3)}...`;
    if (contactUser.notification === null) 
      continue;
    if (contactUser.notification.platform === 'android') {
      sendNotification(contactUser.notification.token, senderWs.contactId, title, body);
    }
    else if (contactUser.notification.platform === 'ios') {
      
    }
  }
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