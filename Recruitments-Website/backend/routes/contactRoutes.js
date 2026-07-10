import express from 'express';
import { 
  submitContact, 
  getAllContacts, 
  getRecentContacts, 
  getContactCount, 
  markContactAsRead 
} from '../controllers/contactController.js';
import { authenticateAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/submit', submitContact);

// Protected routes (admin only)
router.get('/all', authenticateAdmin, getAllContacts);
router.get('/recent', authenticateAdmin, getRecentContacts);
router.get('/count', authenticateAdmin, getContactCount);
router.patch('/:contactId/read', authenticateAdmin, markContactAsRead);

export default router;
