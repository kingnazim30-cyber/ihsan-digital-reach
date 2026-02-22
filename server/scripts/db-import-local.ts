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

// Database config from env (local)
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'al_ihsan';
const DB_PORT = process.env.DB_PORT || '3306';

const DB_DIR = path.join(__dirname, '..', 'database');
const SQL_FILE = path.join(DB_DIR, `${DB_NAME}.sql`);

async function importDatabase() {
  try {
    // Check if SQL file exists
    if (!fs.existsSync(SQL_FILE)) {
      console.error(`❌ SQL file not found: ${SQL_FILE}`);
      console.error('   Run "npm run db:export:local" first to create the dump file.');
      process.exit(1);
    }

    console.log('📥 Importing database to Local WAMP...');
    console.log(`   Database: ${DB_NAME}`);
    console.log(`   Host: ${DB_HOST}:${DB_PORT}`);
    console.log(`   User: ${DB_USER}`);
    console.log(`   File: ${SQL_FILE}`);
    
    // Step 1: Create database if it doesn't exist
    console.log('\n   1. Creating database if not exists...');
    const passwordArg = DB_PASSWORD ? `-p"${DB_PASSWORD}"` : '';
    const createDbCmd = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} -e "CREATE DATABASE IF NOT EXISTS ${DB_NAME} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"`;
    
    await execAsync(createDbCmd, {
      shell: true,
    } as any);
    console.log('   ✅ Database ready');
    
    // Step 2: Import SQL file
    console.log('   2. Importing SQL file...');
    const importCmd = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} ${DB_NAME} < "${SQL_FILE}"`;
    
    await execAsync(importCmd, {
      shell: true,
    } as any);
    
    console.log('✅ Database imported successfully!');
  } catch (error: any) {
    console.error('❌ Import failed:', error.message);
    if (error.stderr) {
      console.error('   Error details:', error.stderr);
    }
    process.exit(1);
  }
}

importDatabase();
