import express from 'express';
import { chatWithAI } from '../controllers/AIController.js';

const router = express.Router();

// AI chat endpoint
router.post('/chat', chatWithAI);

export default router;