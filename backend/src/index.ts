import { toNodeHandler } from 'better-auth/node';
import express from 'express';
import { auth } from './utils/auth.ts';
import contactRequestsRouter from './routes/contact-requests.ts'
import constactsRouter from './routes/contacts.ts'
import authMiddleware from './middleware/auth.ts';
import ErrorHandlerMiddleware from './middleware/error-handler.ts';

const app = express();

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use(authMiddleware);

app.use('/api/contact-requests', contactRequestsRouter);
app.use('/api/contacts', constactsRouter);

app.use(ErrorHandlerMiddleware);


const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}.`)
});