import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import {
  getStaff,
  getAllStaff,
  getStaffById,
  createStaff,
  updateStaff,
  deleteStaff,
} from '../controllers/staff.controller';
import { authenticate } from '../middleware/auth';

const router = Router();

// Configure multer for file uploads
const uploadsDir = path.join(__dirname, '../../uploads/staff');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'staff-' + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed'));
  },
});

// Public route - get active staff
router.get('/', getStaff);

// Admin routes
router.get('/all', authenticate, getAllStaff);
router.get('/:id', authenticate, getStaffById);
router.post('/', authenticate, upload.single('photo'), async (req, res, next) => {
  try {
    if (req.file) {
      req.body.photoUrl = `/uploads/staff/${req.file.filename}`;
    }
    next();
  } catch (error) {
    next(error);
  }
}, createStaff);
router.put('/:id', authenticate, upload.single('photo'), async (req, res, next) => {
  try {
    if (req.file) {
      req.body.photoUrl = `/uploads/staff/${req.file.filename}`;
    }
    next();
  } catch (error) {
    next(error);
  }
}, updateStaff);
router.delete('/:id', authenticate, deleteStaff);

export default router;
