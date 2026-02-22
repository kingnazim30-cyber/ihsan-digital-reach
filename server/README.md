# Al Ihsan Backend Server

Backend API server for Al Ihsan Digital Reach application.

## Database Management

This project supports dual MySQL database connections:
- **Local WAMP MySQL** (development)
- **Railway MySQL** (production)

### Environment Variables

Create a `.env` file in the `server/` directory with the following variables:

#### Local WAMP Configuration
```env
NODE_ENV=development
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=al_ihsan
DB_PORT=3306
```

#### Railway Configuration
Railway automatically provides MySQL credentials. You can use either naming convention:

**Option 1 - Standard naming:**
```env
DB_HOST=<railway_host>
DB_USER=<railway_username>
DB_PASSWORD=<railway_password>
DB_NAME=<railway_database>
DB_PORT=<railway_port>
```

**Option 2 - Railway naming (auto-provided):**
```env
MYSQLHOST=<railway_host>
MYSQLUSER=<railway_username>
MYSQLPASSWORD=<railway_password>
MYSQLDATABASE=<railway_database>
MYSQLPORT=<railway_port>
```

The application automatically detects and uses either naming style.

### Database Scripts

All database operations are available via npm scripts:

#### Export Database
Export current local database to SQL file:
```bash
npm run db:export:local
```
This creates `server/database/al_ihsan.sql` with the complete database schema and data.

#### Import to Local WAMP
Import SQL file into local WAMP MySQL:
```bash
npm run db:import:local
```
**Prerequisites:**
- WAMP MySQL service must be running
- `.env` file configured with local credentials
- SQL dump file exists at `server/database/al_ihsan.sql`

#### Import to Railway
Import SQL file into Railway MySQL:
```bash
npm run db:import:railway
```
**Prerequisites:**
- Railway MySQL credentials configured in `.env` or Railway environment variables
- SQL dump file exists at `server/database/al_ihsan.sql`
- Railway MySQL allows external connections

#### Test Connections
Test local WAMP connection:
```bash
npm run db:test:local
```

Test Railway connection:
```bash
npm run db:test:railway
```

### Manual Database Import (MySQL Workbench)

#### Local WAMP Import

1. **Start WAMP Server**
   - Ensure WAMP is running and MySQL service is active

2. **Open MySQL Workbench**
   - Launch MySQL Workbench application

3. **Create New Connection** (if not exists)
   - Click "+" to add a new connection
   - Configure:
     - **Connection Name**: `Local WAMP`
     - **Hostname**: `127.0.0.1`
     - **Port**: `3306`
     - **Username**: `root`
     - **Password**: (leave blank or enter your WAMP MySQL password)
   - Click "Test Connection" → "OK"

4. **Create Database Schema**
   - Connect to the server
   - Right-click → "Create Schema"
   - Schema name: `al_ihsan`
   - Click "Apply"

5. **Import Database**
   - Select the `al_ihsan` schema
   - Go to **Server → Data Import**
   - Choose:
     - **Import from Self-Contained File**: Select `server/database/al_ihsan.sql`
     - OR **Import from Dump Project Folder**: Select `server/database/` folder
   - Under "Default Target Schema", select: `al_ihsan`
   - Click "Start Import"

#### Railway Import

1. **Get Railway MySQL Credentials**
   - Go to Railway project dashboard
   - Navigate to MySQL plugin/service
   - Copy connection details (host, port, username, password, database)

2. **Configure Railway Environment Variables**
   - In Railway project → Variables tab
   - Add variables (either naming style works):
     ```
     DB_HOST=<railway_host>
     DB_USER=<railway_username>
     DB_PASSWORD=<railway_password>
     DB_NAME=<railway_database>
     DB_PORT=<railway_port>
     ```
   OR use Railway's auto-provided variables:
     ```
     MYSQLHOST=<railway_host>
     MYSQLUSER=<railway_username>
     MYSQLPASSWORD=<railway_password>
     MYSQLDATABASE=<railway_database>
     MYSQLPORT=<railway_port>
     ```

3. **Connect MySQL Workbench to Railway**
   - Open MySQL Workbench
   - Create new connection:
     - **Connection Name**: `Railway Production`
     - **Hostname**: `<railway_host>`
     - **Port**: `<railway_port>` (usually 3306)
     - **Username**: `<railway_username>`
     - **Password**: `<railway_password>`
   - Click "Test Connection" → "OK"

4. **Import Database to Railway**
   - Connect to Railway MySQL server
   - Go to **Server → Data Import**
   - Choose:
     - **Import from Self-Contained File**: Select `server/database/al_ihsan.sql`
     - OR **Import from Dump Project Folder**: Select `server/database/` folder
   - Under "Default Target Schema", select: `<railway_database_name>`
   - Click "Start Import"

### Verify Database Connection

After importing, verify the connection using the health check endpoint:

```bash
# Start the server
npm run dev

# In another terminal or browser
curl http://localhost:5000/api/health/db
```

Expected response:
```json
{
  "ok": true,
  "env": "development",
  "host": "localhost",
  "db": "al_ihsan"
}
```

### MySQL Client Path

If MySQL client is not in your PATH, set the `MYSQL_BIN_PATH` environment variable:

```env
MYSQL_BIN_PATH=C:\wamp64\bin\mysql\mysql9.1.0\bin
```

The scripts will automatically use this path to locate `mysql.exe` and `mysqldump.exe`.

### Troubleshooting

#### "mysql: command not found"
- Ensure MySQL client is installed
- Add MySQL bin directory to PATH, or set `MYSQL_BIN_PATH` in `.env`
- Default WAMP path: `C:\wamp64\bin\mysql\mysql9.1.0\bin`

#### "Access denied for user"
- Verify username and password in `.env`
- For WAMP, password is usually empty (blank)
- Check MySQL user permissions

#### Railway Connection Fails
- Verify Railway credentials are correct
- Check if Railway MySQL allows external connections
- Some Railway instances require SSL - the script handles this automatically
- Ensure your IP is whitelisted (if Railway requires it)

#### Import Errors
- Ensure SQL file exists at `server/database/al_ihsan.sql`
- Check SQL file syntax is valid
- Verify target database exists or can be created
- Check user has CREATE DATABASE permission (for Railway)

### Development

```bash
# Install dependencies
npm install

# Run migrations (Prisma)
npm run migrate

# Generate Prisma Client
npm run generate

# Start development server
npm run dev
```

### Production

```bash
# Build TypeScript
npm run build

# Start production server
npm start
```
