import express from 'express';
import { createNotificationToken, deleteNotificationToken, updateNotificationToken } from '../controllers/notification-token.ts';

const router = express.Router();

router.route("/").post(createNotificationToken);
router.route("/:id").delete(deleteNotificationToken).patch(updateNotificationToken);


export default router;