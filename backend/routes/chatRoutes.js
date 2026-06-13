import express from 'express';
import { accessChat, fetchChats, allMessages, sendMessage } from '../controllers/chatController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Chat routes
router.route('/').post(protect, accessChat).get(protect, fetchChats);

// Message routes (using same router file for simplicity, or we can export separately)
// Actually I'll split it for cleanliness in index.js, but let's export all from here to save files.
router.route('/messages').post(protect, sendMessage);
router.route('/messages/:chatId').get(protect, allMessages);

export default router;
