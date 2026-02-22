// Load environment variables FIRST before any other imports
import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import path from 'path';
import { errorHandler } from './middleware/error';
import authRoutes from './routes/auth.routes';
import programsRoutes from './routes/programs.routes';
import galleryRoutes from './routes/gallery.routes';
import admissionsRoutes from './routes/admissions.routes';
import contactRoutes from './routes/contact.routes';
import contentRoutes from './routes/content.routes';
import staffRoutes from './routes/staff.routes';
import feedbackRoutes from './routes/feedback.routes';
import healthRoutes from './routes/health.routes';

const app = express();

// CORS configuration - Allow multiple frontend origins
const allowedOrigins = process.env.CLIENT_URLS
  ? process.env.CLIENT_URLS.split(',').map(url => url.trim())
  : ['http://localhost:8080', 'http://localhost:5173'];

const isDevelopment = process.env.NODE_ENV !== 'production';

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps or curl requests)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else if (isDevelopment) {
        // In development, allow all origins for flexibility
        callback(null, true);
      } else {
        // In production, only allow specified origins
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploads
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Serve gallery images
app.use('/gallery', express.static(path.join(__dirname, '../uploads/GALLERY')));

// Serve staff images
app.use('/uploads/staff', express.static(path.join(__dirname, '../uploads/staff')));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Health check routes (including DB health)
app.use('/api/health', healthRoutes);

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/programs', programsRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/admissions', admissionsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/feedback', feedbackRoutes);

// Global error handler
app.use(errorHandler);

export default app;

