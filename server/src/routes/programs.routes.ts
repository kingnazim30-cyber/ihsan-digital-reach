import { Router } from 'express';
import {
  getPrograms,
  getAllPrograms,
  getProgram,
  createProgram,
  updateProgram,
  deleteProgram,
  deleteFirstProgram,
} from '../controllers/programs.controller';
import { authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/admin';

const router = Router();

router.get('/', getPrograms);
router.get('/all', authenticate, getAllPrograms);
router.get('/:id', getProgram);
router.post('/', authenticate, requireAdmin, createProgram);
router.put('/:id', authenticate, requireAdmin, updateProgram);
router.delete('/:id', authenticate, requireAdmin, deleteProgram);
router.delete('/first/delete', authenticate, requireAdmin, deleteFirstProgram);

export default router;

