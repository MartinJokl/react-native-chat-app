import express from 'express';
import { acceptContactRequest, createContactRequest } from '../controllers/contact-requests.ts';

const router = express.Router();

router.route('/').post(createContactRequest);
router.route('/:id').post(acceptContactRequest);

export default router;