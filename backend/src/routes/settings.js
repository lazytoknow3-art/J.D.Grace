import { Router } from 'express';
import { getSettings, updateSettings } from '../controllers/settingsController.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

// Public: visitors need settings for WhatsApp, phone, email buttons
router.get('/', getSettings);

// Protected Admin: only admin can update contact and branding
router.put('/', protect, adminOnly, updateSettings);

export default router;

