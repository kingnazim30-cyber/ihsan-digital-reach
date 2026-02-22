// Load environment variables FIRST before any other imports
import dotenv from 'dotenv';
dotenv.config();

// Build DATABASE_URL from DB_HOST vars if missing
if (!process.env.DATABASE_URL) {
  const DB_HOST = process.env.DB_HOST || 'localhost';
  const DB_USER = process.env.DB_USER || 'root';
  const DB_PASSWORD = process.env.DB_PASSWORD || '';
  const DB_NAME = process.env.DB_NAME || 'al_ihsan';
  const DB_PORT = process.env.DB_PORT || '3306';
  
  // Build connection string: mysql://user:password@host:port/database
  // Format matches .env.example: mysql://root:@localhost:3306/al_ihsan (colon even when password empty)
  const passwordPart = DB_PASSWORD ? `${DB_PASSWORD}@` : '@';
  process.env.DATABASE_URL = `mysql://${DB_USER}:${passwordPart}${DB_HOST}:${DB_PORT}/${DB_NAME}`;
}

// Check if DATABASE_URL is still missing after fallback
if (!process.env.DATABASE_URL) {
  console.error('❌ Missing DATABASE_URL in server/.env. Add DATABASE_URL to run Prisma.');
  console.error('   Example: DATABASE_URL="mysql://root:@localhost:3306/al_ihsan"');
  process.exit(1);
}

import app from './app';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();
const PORT = process.env.PORT || 5000;

// Seed admin user if none exists
async function seedAdmin() {
  const userCount = await prisma.user.count();
  
  if (userCount === 0) {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@alihsan.edu.my';
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const adminName = process.env.ADMIN_NAME || 'Admin User';
    
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    
    await prisma.user.create({
      data: {
        email: adminEmail,
        name: adminName,
        passwordHash,
        role: 'ADMIN',
      },
    });
    
    console.log(`✅ Admin user created: ${adminEmail}`);
  }
}

// Initialize server
async function startServer() {
  try {
    // Seed admin
    await seedAdmin();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

startServer();

// Graceful shutdown
process.on('SIGTERM', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

