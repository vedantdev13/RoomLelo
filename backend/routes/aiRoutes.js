import express from 'express';
import rateLimit from 'express-rate-limit';
import { chatAssistant } from '../controllers/aiController.js';

const router = express.Router();

// Specific rate limiting for AI endpoint
// Max 20 requests per 15 minutes per IP
const aiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 20, 
  message: {
    error: 'Too many requests to the AI Assistant. Please try again later.',
    fallbackMessage: 'I am receiving too many messages right now. Please wait a few minutes before trying again.'
  },
  standardHeaders: true, 
  legacyHeaders: false, 
});

router.post('/chat', aiRateLimiter, chatAssistant);

export default router;
