# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Common Commands

### Development
- `npm start` - Run the demo application that showcases all CRUD operations
- `npm test` - Run the test suite for UserService
- `npm run build` - Compile TypeScript to JavaScript
- `npm run dev` - Run in watch mode with `ts-node --watch src/index.ts`

### Database Setup
- `mysql -u root -p < database.sql` - Create the users table
- Configure `.env` with your database credentials before running

## Architecture Overview

### Database Layer
- Uses **mysql2** with promise support for async/await
- Connection pooling managed in `src/database.ts:6-15`
- Pool configuration: 10 connections, unlimited queue
- Test connection function available via `testConnection()`

### Service Layer Pattern
- All business logic encapsulated in `UserService` class (`src/services/UserService.ts`)
- Database operations separated from interface/presentation
- Parameterized queries throughout for SQL injection prevention

### TypeScript Integration
- Strong typing with `User` interface (`src/models/User.ts`)
- Type-safe CRUD operations using generics and partial types
- Optional fields marked with `?` for database nullable columns

### Key Design Decisions

1. **Connection Pooling**: Created once and exported for reuse across services
2. **Partial Updates**: Dynamic SQL generation for `updateUser()` based on provided fields
3. **Error Handling**:
   - Throws specific errors for missing records
   - Returns `null` for non-existent lookups
   - Affected rows count for delete operations
4. **Search Functionality**: Uses `LIKE` with wildcards for name searches
5. **Timestamps**: Auto-updated `updated_at` on all updates

## File Structure

- `src/database.ts` - Connection pool and test utility
- `src/models/User.ts` - User interface definition
- `src/services/UserService.ts` - All CRUD operations implementation
- `src/index.ts` - Demo application showcasing all features
- `src/test.ts` - Unit tests for all CRUD operations
- `database.sql` - Schema creation script

## Usage Patterns

When adding new services:
1. Create interface in `models/` directory
2. Implement class in `services/` directory
3. Import and export the instance from the service file
4. Use the connection pool from `database.ts`

Example new service pattern:
```typescript
// models/Product.ts
export interface Product { ... }

// services/ProductService.ts
export class ProductService {
  async create(product: Omit<Product, 'id'>): Promise<Product> { ... }
}
export const productService = new ProductService();
```