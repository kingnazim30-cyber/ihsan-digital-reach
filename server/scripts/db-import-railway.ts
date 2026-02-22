import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const execAsync = promisify(exec);

// MySQL paths
const MYSQL_BIN_PATH = process.env.MYSQL_BIN_PATH || 'C:\\wamp64\\bin\\mysql\\mysql9.1.0\\bin';
const MYSQL = process.platform === 'win32' 
  ? path.join(MYSQL_BIN_PATH, 'mysql.exe')
  : 'mysql';

// Database config from env (Railway - supports both naming styles)
const DB_HOST = process.env.DB_HOST || process.env.MYSQLHOST;
const DB_USER = process.env.DB_USER || process.env.MYSQLUSER;
const DB_PASSWORD = process.env.DB_PASSWORD || process.env.MYSQLPASSWORD;
const DB_NAME = process.env.DB_NAME || process.env.MYSQLDATABASE;
const DB_PORT = process.env.DB_PORT || process.env.MYSQLPORT || '3306';

const DB_DIR = path.join(__dirname, '..', 'database');
const SQL_FILE = path.join(DB_DIR, 'al_ihsan.sql'); // Default name

async function importDatabase() {
  try {
    // Validate Railway credentials
    if (!DB_HOST || !DB_USER || !DB_PASSWORD || !DB_NAME) {
      console.error('❌ Missing Railway database credentials!');
      console.error('   Please set environment variables:');
      console.error('   - DB_HOST or MYSQLHOST');
      console.error('   - DB_USER or MYSQLUSER');
      console.error('   - DB_PASSWORD or MYSQLPASSWORD');
      console.error('   - DB_NAME or MYSQLDATABASE');
      console.error('   - DB_PORT or MYSQLPORT (optional, defaults to 3306)');
      process.exit(1);
    }

    // Check if SQL file exists
    if (!fs.existsSync(SQL_FILE)) {
      console.error(`❌ SQL file not found: ${SQL_FILE}`);
      console.error('   Run "npm run db:export:local" first to create the dump file.');
      process.exit(1);
    }

    console.log('📥 Importing database to Railway...');
    console.log(`   Database: ${DB_NAME}`);
    console.log(`   Host: ${DB_HOST}:${DB_PORT}`);
    console.log(`   User: ${DB_USER}`);
    console.log(`   File: ${SQL_FILE}`);
    
    // Step 1: Test connection
    console.log('\n   1. Testing connection...');
    const passwordArg = `-p"${DB_PASSWORD}"`;
    const testCmd = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} --ssl-mode=REQUIRED -e "SELECT 1;"`;
    
    try {
      await execAsync(testCmd, {
        shell: true,
      } as any);
      console.log('   ✅ Connection successful');
    } catch (error: any) {
      // Try without SSL if SSL fails
      console.log('   ⚠️  SSL connection failed, trying without SSL...');
      const testCmdNoSSL = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} -e "SELECT 1;"`;
      await execAsync(testCmdNoSSL, {
        shell: true,
      } as any);
      console.log('   ✅ Connection successful (without SSL)');
    }
    
    // Step 2: Create database if it doesn't exist (if Railway allows)
    console.log('   2. Ensuring database exists...');
    const createDbCmd = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} --ssl-mode=REQUIRED -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"`;
    
    try {
      await execAsync(createDbCmd, {
        shell: true,
      } as any);
      console.log('   ✅ Database ready');
    } catch (error: any) {
      // Try without SSL
      const createDbCmdNoSSL = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"`;
      try {
        await execAsync(createDbCmdNoSSL, {
          shell: true,
        } as any);
        console.log('   ✅ Database ready');
      } catch (createError: any) {
        console.log('   ⚠️  Database creation skipped (may already exist or not allowed)');
      }
    }
    
    // Step 3: Import SQL file
    console.log('   3. Importing SQL file...');
    const importCmd = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} --ssl-mode=REQUIRED ${DB_NAME} < "${SQL_FILE}"`;
    
    try {
      await execAsync(importCmd, {
        shell: true,
      } as any);
      console.log('✅ Database imported successfully!');
    } catch (error: any) {
      // Try without SSL
      console.log('   ⚠️  SSL import failed, trying without SSL...');
      const importCmdNoSSL = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} ${DB_NAME} < "${SQL_FILE}"`;
      await execAsync(importCmdNoSSL, {
        shell: true,
      } as any);
      console.log('✅ Database imported successfully!');
    }
  } catch (error: any) {
    console.error('❌ Import failed:', error.message);
    if (error.stderr) {
      console.error('   Error details:', error.stderr);
    }
    console.error('\n   Troubleshooting:');
    console.error('   1. Verify Railway credentials are correct');
    console.error('   2. Check if Railway MySQL allows external connections');
    console.error('   3. Ensure SQL file exists and is valid');
    process.exit(1);
  }
}

importDatabase();
