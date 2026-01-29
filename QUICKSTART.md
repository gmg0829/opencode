# Quick Start Guide

This guide will help you get the TypeScript MySQL CRUD project up and running in minutes.

## Step 1: Navigate to Project
```bash
cd /home/gaominggang/apps/opencode
```

## Step 2: Verify Installation
Check that dependencies are installed:
```bash
npm list
```

## Step 3: Setup Database

### Option A: Using MySQL Command Line
```bash
mysql -u root -p < database.sql
```

### Option B: Manual Setup
```bash
# Login to MySQL
mysql -u root -p

# In MySQL console:
CREATE DATABASE test_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE test_db;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  age INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_email (email),
  INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE utf8mb4_unicode_ci;

EXIT;
```

## Step 4: Configure Environment

Edit the `.env` file:
```bash
nano .env
```

Update with your database credentials:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=test_db
```

## Step 5: Run the Demo
```bash
npm start
```

This will:
- Connect to the database
- Create 3 sample users
- Demonstrate all CRUD operations
- Display results

## Step 6: Run Tests
```bash
npm test
```

This will run a comprehensive test suite for all operations.

## Step 7: (Optional) Build Project
```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` directory.

## Troubleshooting

### Connection Issues
- Verify MySQL is running: `systemctl status mysql`
- Check credentials in `.env`
- Ensure database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Permission Issues
- Ensure user has proper permissions:
```sql
GRANT ALL PRIVILEGES ON test_db.* TO 'your_user'@'localhost';
FLUSH PRIVILEGES;
```

### Port Issues
- Check if MySQL is on different port:
```bash
netstat -tuln | grep mysql
```
- Update `DB_PORT` in `.env` accordingly

## Common Operations

### Create a User
```typescript
const user = await userService.createUser({
  name: 'John Doe',
  email: 'john@example.com',
  age: 25
});
```

### Get All Users
```typescript
const users = await userService.getAllUsers();
```

### Find User by Email
```typescript
const user = await userService.getUserByEmail('john@example.com');
```

### Update User
```typescript
await userService.updateUser(1, { age: 26 });
```

### Delete User
```typescript
await userService.deleteUser(1);
```

## Next Steps

1. Customize the `User` interface in `src/models/User.ts`
2. Add more fields to the database schema
3. Implement additional services for other tables
4. Add validation and error handling
5. Set up a REST API (Express, Fastify, etc.)
6. Add unit tests with Jest or Mocha

## Project Files Overview

- **src/database.ts**: Database connection and pooling
- **src/models/User.ts**: TypeScript interface for User
- **src/services/UserService.ts**: All CRUD operations
- **src/index.ts**: Demo application
- **src/test.ts**: Test suite
- **database.sql**: Database schema
- **.env**: Configuration (don't commit this!)

## Support

For more details, see the full README.md file.
