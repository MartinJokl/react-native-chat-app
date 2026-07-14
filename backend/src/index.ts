import { toNodeHandler } from 'better-auth/node';
import express from 'express';
import { auth } from './utils/auth.ts';

const app = express();

app.all("/api/auth/*splat", toNodeHandler(auth));


const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server is listening on port ${port}.`)
});