import express from 'express';
import { createWsAuthTicket } from '../controllers/ws-auth-ticket.ts';

const router = express.Router();

router.route("/").post(createWsAuthTicket);


export default router;