import express from 'express';
import { deleteContact, getAllContacts, getContact, updateContact } from '../controllers/contacts.ts';

const router = express.Router();

router.route("/").get(getAllContacts);
router.route("/:id").get(getContact).patch(updateContact).delete(deleteContact);


export default router;