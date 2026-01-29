# TypeScript MySQL CRUD Operations

A complete TypeScript project demonstrating CRUD operations with MySQL using the mysql2 library.

## Project Structure

```
opencode/
├── src/
│   ├── database.ts           # Database connection module
│   ├── index.ts              # Main demo file
│   ├── test.ts               # Test file
│   ├── models/
│   │   └── User.ts          # User interface
│   └── services/
│       └── UserService.ts   # CRUD operations
├── database.sql             # Database initialization script
├── .env                     # Environment variables
├── .env.example             # Environment variables example
├── package.json
└── tsconfig.json           # TypeScript configuration
```

## Prerequisites

- Node.js (v14 or higher)
- MySQL (v5.7 or v8.0+)

## Installation

1. Clone or navigate to the project directory:
```bash
cd /home/gaominggang/apps/opencode
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:

   - Create a MySQL database (or use the provided SQL script):
```bash
mysql -u root -p < database.sql
```

4. Configure environment variables:

   Copy the example file and update with your database credentials:
```bash
cp .env.example .env
```

   Edit `.env` with your MySQL configuration:
```
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=test_db
```

## Usage

### Run the Demo
```bash
npx ts-node src/index.ts
```

This will demonstrate all CRUD operations:
- Create users
- Read all users
- Get user by ID
- Update user information
- Search users by name
- Count users
- Delete user

### Run Tests
```bash
npx ts-node src/test.ts
```

This will run a suite of tests for all CRUD operations.

### Compile TypeScript
```bash
npm run build
```

## CRUD Operations Available

### Create
```typescript
const user = await userService.createUser({
  name: 'John Doe',
  email: 'john@example.com',
  age: 25
});
```

### Read
```typescript
// Get all users
const users = await userService.getAllUsers();

// Get user by ID
const user = await userService.getUserById(1);

// Get user by email
const user = await userService.getUserByEmail('john@example.com');

// Search users by name
const users = await userService.searchUsersByName('John');

// Count users
const count = await userService.countUsers();
```

### Update
```typescript
const updatedUser = await userService.updateUser(1, {
  name: 'Jane Doe',
  age: 26
});
```

### Delete
```typescript
const result = await userService.deleteUser(1);
```

## Database Schema

The `users` table has the following structure:

| Column    | Type         | Description                      |
|-----------|--------------|----------------------------------|
| id        | INT (PK)     | Auto-incrementing primary key    |
| name      | VARCHAR(255) | User name                        |
| email     | VARCHAR(255) | User email (unique)              |
| age       | INT          | User age                         |
| created_at| TIMESTAMP    | Record creation timestamp       |
| updated_at| TIMESTAMP    | Last update timestamp            |

## Features

- Connection pooling for efficient database connections
- TypeScript interfaces for type safety
- Parameterized queries to prevent SQL injection
- Comprehensive CRUD operations
- Search functionality
- Error handling
- Environment-based configuration

## Dependencies

- **mysql2**: Fast MySQL client with promise support
- **typescript**: TypeScript compiler
- **ts-node**: TypeScript execution environment
- **dotenv**: Environment variable management
- **@types/node**: TypeScript definitions for Node.js

## Development

### Project Scripts

Add these to your `package.json` scripts section:

```json
{
  "scripts": {
    "start": "ts-node src/index.ts",
    "test": "ts-node src/test.ts",
    "build": "tsc",
    "dev": "ts-node --watch src/index.ts"
  }
}
```

## Security Notes

- Never commit `.env` files to version control
- Use strong database passwords
- Implement proper authentication in production
- Consider using a connection pool in production
- Use parameterized queries (already implemented) to prevent SQL injection

## License

ISC
