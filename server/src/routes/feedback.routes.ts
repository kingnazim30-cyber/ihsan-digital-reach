import { Router } from 'express';
import {
  createFeedback,
  getFeedback,
  getFeedbackById,
  markFeedbackRead,
  deleteFeedback,
} from '../controllers/feedback.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// Public route - submit feedback
router.post('/', createFeedback);

// Admin routes
router.get('/', authenticate, getFeedback);
router.get('/:id', authenticate, getFeedbackById);
router.patch('/:id/read', authenticate, markFeedbackRead);
router.delete('/:id', authenticate, deleteFeedback);

export default router;
