# Pondok Pengajian Ummatul Ihsan

> Official website for Pondok Pengajian Ummatul Ihsan - A premier Islamic educational institution dedicated to nurturing hafiz scholars with knowledge, faith, and noble character.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Development](#development)
- [Deployment](#deployment)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Security](#security)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

Pondok Pengajian Ummatul Ihsan is a comprehensive web application designed to manage and showcase the institution's educational programs, staff, gallery, admissions, and content. The platform provides both public-facing pages for visitors and a robust admin dashboard for content management.

### Key Highlights

- **Modern Architecture**: Built with React 18, TypeScript, and Express.js
- **Type Safety**: Full TypeScript implementation across frontend and backend
- **Database Management**: MySQL with Prisma ORM for type-safe database access
- **Authentication**: Secure JWT-based authentication system
- **File Management**: Integrated file upload system for images and documents
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Multi-language Support**: Built-in support for Bahasa Malaysia, English, and Arabic

## ✨ Features

### Public Features
- **Home Page**: Showcase institution overview, mission, vision, and values
- **About Us**: Detailed information about the institution
- **Programs**: Display educational programs and courses
- **Gallery**: Image gallery with framed card design and lightbox viewer
- **Admissions**: Admission information and application process
- **Contact**: Contact form and institution information

### Admin Dashboard
- **Programs Management**: Create, edit, delete, and manage educational programs
- **Gallery Management**: Upload, organize, and delete gallery images
- **Staff Management**: Manage staff members with photos and bios
- **Content Management**: Edit dynamic site content
- **Feedback Management**: View and manage user feedback
- **Messages**: View contact form submissions

### Technical Features
- JWT-based authentication
- File upload handling with Multer
- Form validation with Zod
- Responsive design
- SEO optimization
- Structured data (JSON-LD)
- Open Graph and Twitter Card support

## 🛠 Technology Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI + shadcn/ui
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form + Zod
- **Icons**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js with TypeScript
- **Database**: MySQL
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **File Upload**: Multer
- **Validation**: Zod
- **Password Hashing**: bcryptjs

### Development Tools
- TypeScript
- ESLint
- Prettier (recommended)
- Prisma Studio
- ts-node-dev (hot reload)

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (or yarn/pnpm)
- **MySQL**: v8.0.0 or higher
- **Git**: Latest version

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd ihsan-digital-reach-main
```

### 2. Database Setup

Create a MySQL database:

```sql
CREATE DATABASE ihsan_digital_reach CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file with your configuration (see Configuration section)
```

### 4. Frontend Setup

```bash
# Navigate back to root directory
cd ..

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file with your configuration
```

## ⚙️ Configuration

### Backend Environment Variables (`server/.env`)

```env
# Server Configuration
PORT=5000
CORS_ORIGIN=http://localhost:8080
NODE_ENV=development

# Database Configuration (for mysql2 - supports both naming styles)
# Standard naming:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=al_ihsan
DB_PORT=3306

# Railway naming (alternative, auto-detected):
# MYSQLHOST=...
# MYSQLUSER=...
# MYSQLPASSWORD=...
# MYSQLDATABASE=...
# MYSQLPORT=...

# Prisma Database URL (for Prisma ORM)
DATABASE_URL="mysql://root@localhost:3306/al_ihsan"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Initial Admin User (created on first run)
ADMIN_EMAIL="admin@alihsan.edu.my"
ADMIN_PASSWORD="change-this-password"
ADMIN_NAME="Administrator"
```

### Frontend Environment Variables (`.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

### Database Migration

After configuring your database:

```bash
cd server

# Run migrations
npm run migrate

# Generate Prisma Client
npm run generate
```

### Database Import/Export Scripts

The project includes npm scripts for database operations:

```bash
cd server

# Export local database to SQL file
npm run db:export:local

# Import SQL file into local WAMP MySQL
npm run db:import:local

# Import SQL file into Railway MySQL
npm run db:import:railway

# Test local WAMP connection
npm run db:test:local

# Test Railway connection
npm run db:test:railway
```

**Note**: For detailed database import instructions using MySQL Workbench, see [server/README.md](server/README.md).

### Database Import Instructions

#### A) Local WAMP Import

1. **Start WAMP Server**
   - Ensure WAMP is running and MySQL service is active

2. **Open MySQL Workbench**
   - Launch MySQL Workbench application

3. **Create New Connection**
   - Click "+" to add a new connection
   - Configure connection:
     - **Connection Name**: `Local WAMP`
     - **Hostname**: `127.0.0.1`
     - **Port**: `3306`
     - **Username**: `root`
     - **Password**: (leave blank or enter your WAMP MySQL password)
   - Click "Test Connection" to verify
   - Click "OK" to save

4. **Create Database Schema**
   - Connect to the server
   - Right-click in the left panel → "Create Schema"
   - Schema name: `al_ihsan`
   - Click "Apply"

5. **Import Database**
   - Select the `al_ihsan` schema
   - Go to **Server → Data Import**
   - Choose import option:
     - **Import from Self-Contained File**: Select your `.sql` dump file
     - OR **Import from Dump Project Folder**: Select folder containing SQL files
   - Under "Default Target Schema", select: `al_ihsan`
   - Click "Start Import"
   - Wait for import to complete

#### B) Railway Import

1. **Get Railway MySQL Credentials**
   - Go to your Railway project dashboard
   - Navigate to MySQL plugin/service
   - Copy the connection details:
     - Host
     - Port
     - Username
     - Password
     - Database name

2. **Configure Railway Environment Variables**
   - In Railway project → Variables tab
   - Add these variables (use either naming style):
   
   **Option 1 - Standard naming:**
   ```
   DB_HOST=<railway_host>
   DB_USER=<railway_username>
   DB_PASSWORD=<railway_password>
   DB_NAME=<railway_database>
   DB_PORT=<railway_port>
   ```
   
   **Option 2 - Railway naming (auto-provided):**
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
     - **Hostname**: `<railway_host>` (from step 1)
     - **Port**: `<railway_port>` (usually 3306)
     - **Username**: `<railway_username>`
     - **Password**: `<railway_password>`
   - Click "Test Connection" to verify
   - Click "OK" to save

4. **Import Database to Railway**
   - Connect to Railway MySQL server
   - Go to **Server → Data Import**
   - Choose import option:
     - **Import from Self-Contained File**: Select your `.sql` dump file
     - OR **Import from Dump Project Folder**: Select folder containing SQL files
   - Under "Default Target Schema", select: `<railway_database_name>`
   - Click "Start Import"
   - Wait for import to complete

**Note**: The application supports both environment variable naming conventions automatically, so you can use either `DB_*` or `MYSQL*` variables.

## 💻 Development

### Start Development Servers

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
npm run dev
```
Frontend will run on `http://localhost:8080`

### Access Points

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:5000/api
- **Admin Dashboard**: http://localhost:8080/admin/login
- **Prisma Studio**: `cd server && npx prisma studio`

### Default Admin Credentials

Use the credentials from your `server/.env` file:
- **Email**: `ADMIN_EMAIL` value
- **Password**: `ADMIN_PASSWORD` value

**⚠️ Important**: Change the default admin password immediately after first login!

## 📚 API Documentation

### Authentication

#### Admin Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@alihsan.edu.my",
  "password": "your-password"
}
```

### Programs

- `GET /api/programs` - Get all active programs (public)
- `GET /api/programs/all` - Get all programs including inactive (admin)
- `GET /api/programs/:id` - Get program by ID (public)
- `POST /api/programs` - Create program (admin, requires auth)
- `PUT /api/programs/:id` - Update program (admin, requires auth)
- `DELETE /api/programs/:id` - Delete program (admin, requires auth)
- `DELETE /api/programs/first/delete` - Delete first program (admin, requires auth)

### Gallery

- `GET /api/gallery` - Get all gallery items (public)
- `POST /api/gallery` - Upload image (admin, multipart/form-data, requires auth)
- `DELETE /api/gallery/:id` - Delete gallery item (admin, requires auth)

### Staff

- `GET /api/staff` - Get all active staff (public)
- `GET /api/staff/all` - Get all staff including inactive (admin)
- `GET /api/staff/:id` - Get staff by ID (admin)
- `POST /api/staff` - Create staff member (admin, multipart/form-data, requires auth)
- `PUT /api/staff/:id` - Update staff member (admin, multipart/form-data, requires auth)
- `DELETE /api/staff/:id` - Delete staff member (admin, requires auth)

### Admissions

- `GET /api/admissions` - Get admissions information (public)
- `PUT /api/admissions` - Update admissions information (admin, requires auth)

### Contact & Feedback

- `POST /api/contact` - Submit contact form (public)
- `GET /api/contact` - Get all contact messages (admin)
- `POST /api/feedback` - Submit feedback (public)
- `GET /api/feedback` - Get all feedback (admin)

### Site Content

- `GET /api/content` - Get all content (public)
- `GET /api/content/:key` - Get content by key (public)
- `PUT /api/content/:key` - Update content by key (admin, requires auth)

## 📁 Project Structure

```
ihsan-digital-reach-main/
├── public/                 # Static assets
│   ├── favicon.svg        # Site favicon
│   ├── logo.svg          # Institution logo
│   └── site.webmanifest   # PWA manifest
│
├── server/                # Backend application
│   ├── src/
│   │   ├── controllers/   # Route controllers
│   │   ├── middleware/    # Express middleware
│   │   │   ├── auth.ts   # JWT authentication
│   │   │   └── admin.ts  # Admin authorization
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Utilities
│   │   │   ├── validate.ts  # Zod schemas
│   │   │   └── jwt.ts    # JWT helpers
│   │   ├── app.ts        # Express app setup
│   │   └── index.ts      # Server entry point
│   ├── prisma/
│   │   ├── schema.prisma # Database schema
│   │   └── migrations/   # Database migrations
│   ├── uploads/          # Uploaded files
│   │   ├── gallery/      # Gallery images
│   │   └── staff/        # Staff photos
│   └── package.json
│
├── src/                   # Frontend application
│   ├── components/       # React components
│   │   ├── admin/       # Admin components
│   │   ├── layout/      # Layout components
│   │   └── ui/          # UI components (shadcn)
│   ├── contexts/        # React contexts
│   │   └── LanguageContext.tsx
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Utilities
│   │   ├── api.ts       # API client
│   │   └── auth.ts      # Auth helpers
│   ├── pages/           # Page components
│   │   ├── admin/      # Admin pages
│   │   ├── About.tsx
│   │   ├── Gallery.tsx
│   │   ├── Home.tsx
│   │   └── ...
│   ├── config/          # Configuration files
│   └── main.tsx         # Application entry point
│
├── index.html           # HTML template
├── vite.config.ts      # Vite configuration
├── tailwind.config.ts  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
└── package.json        # Frontend dependencies
```

## 🔒 Security

### Production Checklist

- [ ] Change default `JWT_SECRET` to a strong, random value
- [ ] Change default admin credentials
- [ ] Use environment variables for all sensitive data
- [ ] Enable HTTPS/SSL certificates
- [ ] Implement rate limiting
- [ ] Set up proper CORS policies
- [ ] Regular security updates for dependencies
- [ ] Database backup strategy
- [ ] File upload size limits and validation
- [ ] Input sanitization and validation

### Security Best Practices

1. **Never commit `.env` files** - They are in `.gitignore`
2. **Use strong passwords** - Minimum 12 characters with mixed case, numbers, and symbols
3. **Regular updates** - Keep dependencies updated with `npm audit`
4. **Database security** - Use strong database passwords and limit access
5. **File uploads** - Validate file types and sizes
6. **Error handling** - Don't expose sensitive information in error messages

## 🐛 Troubleshooting

### Database Connection Issues

**Problem**: Cannot connect to MySQL database

**Solutions**:
- Verify MySQL service is running
- Check `DATABASE_URL` format: `mysql://user:password@host:port/database`
- Ensure database exists
- Verify user has proper permissions
- Check firewall settings

### CORS Errors

**Problem**: CORS policy blocking requests

**Solutions**:
- Verify `CORS_ORIGIN` in `server/.env` matches frontend URL
- Check browser console for specific CORS errors
- Ensure backend server is running

### File Upload Issues

**Problem**: File uploads failing

**Solutions**:
- Ensure `/server/uploads` directories exist
- Check file permissions (write access)
- Verify file size limits (default: 5MB)
- Check file type restrictions
- Review server logs for specific errors

### Build Errors

**Problem**: Build fails with TypeScript errors

**Solutions**:
- Run `npm install` to ensure dependencies are installed
- Check TypeScript version compatibility
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Verify `tsconfig.json` configuration

### Port Already in Use

**Problem**: Port 5000 or 8080 already in use

**Solutions**:
- Change port in `server/.env` (backend) or `vite.config.ts` (frontend)
- Kill process using the port:
  - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`
  - Linux/Mac: `lsof -ti:5000 | xargs kill`

## 🚢 Deployment

### Production Build

**Backend:**
```bash
cd server
npm run build
npm start
```

**Frontend:**
```bash
npm run build
# Output will be in /dist directory
```

### Environment Setup

1. Set `NODE_ENV=production` in production environment
2. Use production database credentials
3. Configure production URLs in environment variables
4. Set up SSL certificates
5. Configure reverse proxy (nginx/Apache) if needed

### Recommended Hosting

- **Frontend**: Vercel, Netlify, or any static hosting
- **Backend**: Railway, Render, DigitalOcean, or AWS
- **Database**: Managed MySQL service (AWS RDS, DigitalOcean, etc.)

## 📝 Contributing

This is a private project. For internal contributions:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit for review

## 📄 License

This project is proprietary and confidential. All rights reserved.

## 📞 Support

For technical support or questions:
- **Email**: info@alihsan.edu.my
- **Website**: https://alihsan.edu.my

---

**Built with ❤️ for Pondok Pengajian Ummatul Ihsan**

*Knowledge. Faith. Deeds.*
