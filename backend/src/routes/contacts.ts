import express from 'express';
import { getAllContacts } from '../controllers/contacts.ts';

const router = express.Router();

router.route("/").get(getAllContacts);


export default router;