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

// Database config from env (local)
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_NAME = process.env.DB_NAME || 'al_ihsan';
const DB_PORT = process.env.DB_PORT || '3306';

async function testConnection() {
  try {
    console.log('🔍 Testing Local WAMP MySQL connection...');
    console.log(`   Host: ${DB_HOST}:${DB_PORT}`);
    console.log(`   User: ${DB_USER}`);
    console.log(`   Database: ${DB_NAME}`);
    
    const passwordArg = DB_PASSWORD ? `-p"${DB_PASSWORD}"` : '';
    const command = `"${MYSQL}" -h ${DB_HOST} -P ${DB_PORT} -u ${DB_USER} ${passwordArg} -e "SELECT 1 as test, DATABASE() as current_db;"`;
    
    const { stdout, stderr } = await execAsync(command, {
      shell: true,
    } as any);
    
    if (stderr && !String(stderr).includes('Warning')) {
      throw new Error(String(stderr));
    }
    
    console.log('✅ Connection successful!');
    console.log('\n' + String(stdout));
  } catch (error: any) {
    console.error('❌ Connection failed:', error.message);
    if (error.stderr) {
      console.error('   Error details:', error.stderr);
    }
    process.exit(1);
  }
}

testConnection();
