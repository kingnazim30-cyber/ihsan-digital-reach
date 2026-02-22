import { exec } from 'child_process';
import { promisify } from 'util';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const execAsync = promisify(exec);

// MySQL paths
const MYSQL_BIN_PATH = process.env.MYSQL_BIN_PATH || 'C:\\wamp64\\bin\\mysql\\mysql9.1.0\\bin';
const MYSQLDUMP = process.platform === 'win32' 
  ? path.join(MYSQL_BIN_PATH, 'mysqldump.exe')
  : 'mysqldump';

// Database config from env
const DB_HOST = process.env.DB_HOST || process.env.MYSQLHOST || 'localhost';
const DB_USER = process.env.DB_USER || process.env.MYSQLUSER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || process.env.MYSQLPASSWORD || '';
const DB_NAME = process.env.DB_NAME || process.env.MYSQLDATABASE || 'al_ihsan';
const DB_PORT = process.env.DB_PORT || process.env.MYSQLPORT || '3306';

// Ensure database directory exists
const DB_DIR = path.join(__dirname, '..', 'database');
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

const SQL_FILE = path.join(DB_DIR, `${DB_NAME}.sql`);

async function exportDatabase() {
  try {
    console.log('📦 Exporting database...');
    console.log(`   Database: ${DB_NAME}`);
    console.log(`   Host: ${DB_HOST}:${DB_PORT}`);
    console.log(`   User: ${DB_USER}`);
    
    // Build mysqldump command
    const passwordArg = DB_PASSWORD ? `-p"${DB_PASSWORD}"` : '';
    const command = `"${MYSQLDUMP}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} --databases ${DB_NAME} --routines --triggers --single-transaction --add-drop-database > "${SQL_FILE}"`;
    
    console.log(`\n   Executing: mysqldump ${DB_NAME}...`);
    
    await execAsync(command, {
      shell: true,
    } as any);
    
    // Check if file was created and has content
    if (fs.existsSync(SQL_FILE)) {
      const stats = fs.statSync(SQL_FILE);
      if (stats.size > 0) {
        console.log(`✅ Database exported successfully!`);
        console.log(`   File: ${SQL_FILE}`);
        console.log(`   Size: ${(stats.size / 1024).toFixed(2)} KB`);
      } else {
        throw new Error('Export file is empty');
      }
    } else {
      throw new Error('Export file was not created');
    }
  } catch (error: any) {
    console.error('❌ Export failed:', error.message);
    if (error.stderr) {
      console.error('   Error details:', error.stderr);
    }
    process.exit(1);
  }
}

exportDatabase();
