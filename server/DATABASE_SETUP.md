# Database Setup Guide

## Quick Start

### 1. Configure Environment Variables

Edit `server/.env` and set your MySQL password:

```env
DB_PASSWORD=your_mysql_password_here
```

For WAMP, if MySQL root has no password, leave it blank:
```env
DB_PASSWORD=
```

### 2. Import Database

**Option A: Using npm scripts (Recommended)**
```bash
cd server
npm run db:import:local
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Connect to your local MySQL server
3. Create schema `al_ihsan` if it doesn't exist
4. Go to Server → Data Import
5. Select `server/database/al_ihsan.sql`
6. Target schema: `al_ihsan`
7. Click "Start Import"

### 3. Verify Import

Test the connection:
```bash
npm run db:test:local
```

Or check via API:
```bash
npm run dev
# Then visit: http://localhost:5000/api/health/db
```

## Railway Import

### 1. Set Railway Credentials

Add to `server/.env` or Railway environment variables:
```env
DB_HOST=<railway_host>
DB_USER=<railway_user>
DB_PASSWORD=<railway_password>
DB_NAME=<railway_database>
DB_PORT=<railway_port>
```

### 2. Import to Railway

```bash
npm run db:import:railway
```

### 3. Verify Railway Connection

```bash
npm run db:test:railway
```

## Available Scripts

- `npm run db:export:local` - Export local database to SQL file
- `npm run db:import:local` - Import SQL file to local WAMP MySQL
- `npm run db:import:railway` - Import SQL file to Railway MySQL
- `npm run db:test:local` - Test local WAMP connection
- `npm run db:test:railway` - Test Railway connection

## Troubleshooting

### MySQL Password Issues

If you get "Access denied" errors:
1. Check your MySQL root password in WAMP
2. Update `server/.env` with the correct password
3. For WAMP, you may need to set a password or use the WAMP MySQL console

### MySQL Client Not Found

If scripts can't find MySQL client:
1. Set `MYSQL_BIN_PATH` in `.env`:
   ```env
   MYSQL_BIN_PATH=C:\wamp64\bin\mysql\mysql9.1.0\bin
   ```
2. Or add MySQL bin directory to your system PATH

### Railway Connection Fails

1. Verify credentials are correct
2. Check Railway MySQL allows external connections
3. Some Railway instances require SSL (script handles this automatically)
4. Ensure your IP is whitelisted (if Railway requires it)
