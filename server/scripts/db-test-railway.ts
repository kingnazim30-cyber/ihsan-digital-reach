import { exec } from 'child_process';
import { promisify } from 'util';
import dotenv from 'dotenv';
import * as path from 'path';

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

async function testConnection() {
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

    console.log('🔍 Testing Railway MySQL connection...');
    console.log(`   Host: ${DB_HOST}:${DB_PORT}`);
    console.log(`   User: ${DB_USER}`);
    console.log(`   Database: ${DB_NAME}`);
    
    const passwordArg = `-p"${DB_PASSWORD}"`;
    
    // Try with SSL first
    let command = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} --ssl-mode=REQUIRED -e "SELECT 1 as test, DATABASE() as current_db;"`;
    
    try {
      const { stdout, stderr } = await execAsync(command, {
        shell: true,
      } as any);
      
      if (stderr && !String(stderr).includes('Warning')) {
        throw new Error(String(stderr));
      }
      
      console.log('✅ Connection successful (with SSL)!');
      console.log('\n' + String(stdout));
      return;
    } catch (error: any) {
      // Try without SSL
      console.log('   ⚠️  SSL connection failed, trying without SSL...');
      command = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} -e "SELECT 1 as test, DATABASE() as current_db;"`;
      
      const { stdout, stderr } = await execAsync(command, {
        shell: true,
      } as any);
      
      if (stderr && !String(stderr).includes('Warning')) {
        throw new Error(String(stderr));
      }
      
      console.log('✅ Connection successful (without SSL)!');
      console.log('\n' + String(stdout));
    }
  } catch (error: any) {
    console.error('❌ Connection failed:', error.message);
    if (error.stderr) {
      console.error('   Error details:', error.stderr);
    }
    console.error('\n   Troubleshooting:');
    console.error('   1. Verify Railway credentials are correct');
    console.error('   2. Check if Railway MySQL allows external connections');
    console.error('   3. Ensure your IP is whitelisted (if required)');
    process.exit(1);
  }
}

testConnection();
