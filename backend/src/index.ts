import { toNodeHandler } from 'better-auth/node';
import express from 'express';
import { auth } from './utils/auth.ts';
import contactRequestsRouter from './routes/contact-requests.ts'
import constactsRouter from './routes/contacts.ts'
import messagesRouter from './routes/messages.ts'
import wsAuthTicketRouter from './routes/ws-auth-ticket.ts'
import notificationTokenRouter from './routes/notification-token.ts'
import authMiddleware from './middleware/auth.ts';
import ErrorHandlerMiddleware from './middleware/error-handler.ts';
import cors from "cors";
import handleUpgrades from './ws/upgrade.ts';
import { createServer } from 'http';

const app = express();
const server = createServer(app);

handleUpgrades(server);

app.use(
  cors({
    origin: process.env.FRONT_END_URL,
    methods: ["GET", "POST", "PATCH", "DELETE"],
    credentials: true
  })
);


app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

// app.use((req, res, next) => setTimeout(next, 1000)); // Test slower connection DONT FORGET TO REMOVE

app.use(authMiddleware);

app.use('/api/contact-requests', contactRequestsRouter);
app.use('/api/contacts', constactsRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/ws-auth-ticket', wsAuthTicketRouter);
app.use('/api/notification-token', notificationTokenRouter);

app.use(ErrorHandlerMiddleware);

const port = process.env.PORT || 3000;
server.listen(port, () => {
  console.log(`Server is listening on port ${port}.`)
});