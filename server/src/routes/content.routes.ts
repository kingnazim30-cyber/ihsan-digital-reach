import { Router } from 'express';
import {
  getContent,
  updateContent,
} from '../controllers/content.controller';
import { authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';

const router = Router();

router.get('/', getContent);
router.get('/:key', getContent);
router.put('/:key', authenticate, requireAdmin, updateContent);

export default router;

