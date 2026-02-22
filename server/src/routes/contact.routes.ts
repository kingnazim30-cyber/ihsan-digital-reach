import { Router } from 'express';
import {
  createContact,
  getContacts,
} from '../controllers/contact.controller';
import { authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';

const router = Router();

router.post('/', createContact);
router.get('/', authenticate, requireAdmin, getContacts);

export default router;

