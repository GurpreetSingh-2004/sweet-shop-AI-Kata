# Complete Setup Guide

## Quick Start Checklist

- [ ] Install Node.js (v18+)
- [ ] Install PostgreSQL (v12+)
- [ ] Create PostgreSQL database
- [ ] Set up backend environment variables
- [ ] Install backend dependencies
- [ ] Install frontend dependencies
- [ ] Run backend server
- [ ] Run frontend server

## Detailed Steps

### 1. Database Setup

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE sweet_shop;

-- Exit psql
\q
```

### 2. Backend Environment Variables

Create `sweet-shop-backend/.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sweet_shop
DB_USER=postgres
DB_PASSWORD=your_password_here
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=24h
PORT=3000
NODE_ENV=development
```

### 3. Install and Run Backend

```bash
cd sweet-shop-backend
npm install
npm run build
npm run dev
```

### 4. Install and Run Frontend

```bash
cd sweet-shop-frontend
npm install
npm run dev
```

### 5. Create First Admin User

You can create an admin user by:
1. Registering through the UI
2. Manually updating the database:

```sql
UPDATE users SET role = 'admin' WHERE email = 'your-email@example.com';
```

## Testing

### Backend Tests
```bash
cd sweet-shop-backend
npm test
```

### Manual Testing
1. Register a new user
2. Login with credentials
3. Browse sweets
4. Search for sweets
5. Purchase a sweet
6. (As admin) Add/edit/delete sweets
7. (As admin) Restock inventory

## Troubleshooting

### Database Connection Issues
- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: Change port in `vite.config.ts`

### Module Not Found Errors
- Run `npm install` in both directories
- Delete `node_modules` and reinstall if needed

