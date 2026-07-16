import express from 'express';
import { getMessages } from '../controllers/message.ts';

const router = express.Router();

router.route("/:id").get(getMessages);


export default router;