import { Router } from 'express';
import {
  getAdmissions,
  updateAdmissions,
} from '../controllers/admissions.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// Public route - get admissions info
router.get('/', getAdmissions);

// Admin route - update admissions editor
router.put('/', authenticate, updateAdmissions);

export default router;

