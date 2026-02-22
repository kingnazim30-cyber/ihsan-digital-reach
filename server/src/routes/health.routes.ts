import express from 'express';
import db from '../config/db';

const router = express.Router();

// Database health check endpoint
router.get('/db', async (req, res) => {
  try {
    // Test database connection
    const [rows] = await db.query('SELECT 1 as ok');
    
    // Get resolved environment variables
    const resolvedHost = process.env.DB_HOST || process.env.MYSQLHOST || 'localhost';
    const resolvedDb = process.env.DB_NAME || process.env.MYSQLDATABASE || 'al_ihsan';
    
    res.json({
      ok: true,
      env: process.env.NODE_ENV || 'development',
      host: resolvedHost,
      db: resolvedDb,
    });
  } catch (error: any) {
    res.status(500).json({
      ok: false,
      error: error.message || 'Database connection failed',
      env: process.env.NODE_ENV || 'development',
      host: process.env.DB_HOST || process.env.MYSQLHOST || 'localhost',
      db: process.env.DB_NAME || process.env.MYSQLDATABASE || 'al_ihsan',
    });
  }
});

export default router;
