import express from 'express';
import { acceptContactRequest, createContactRequest, getContactRequests } from '../controllers/contact-requests.ts';

const router = express.Router();

router.route('/').post(createContactRequest).get(getContactRequests);
router.route('/:id').post(acceptContactRequest);

export default router;