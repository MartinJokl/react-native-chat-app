import express from 'express';
import { acceptContactRequest, createContactRequest, deleteContactRequest, getContactRequests } from '../controllers/contact-requests.ts';

const router = express.Router();

router.route('/').post(createContactRequest).get(getContactRequests);
router.route('/:id').post(acceptContactRequest).delete(deleteContactRequest);

export default router;