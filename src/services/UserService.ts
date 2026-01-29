import { pool } from '../database';
import { User } from '../models/User';

export class UserService {
  // CREATE - Insert a new user
  async createUser(user: Omit<User, 'id' | 'created_at' | 'updated_at'>): Promise<User> {
    const query = `
      INSERT INTO users (name, email, age)
      VALUES (?, ?, ?)
    `;
    const values = [user.name, user.email, user.age];

    const [result] = await pool.execute(query, values);
    const insertId = (result as any).insertId;

    return this.getUserById(insertId);
  }

  // READ - Get all users
  async getAllUsers(): Promise<User[]> {
    const query = 'SELECT * FROM users ORDER BY created_at DESC';
    const [rows] = await pool.execute(query);
    return rows as User[];
  }

  // READ - Get user by ID
  async getUserById(id: number): Promise<User> {
    const query = 'SELECT * FROM users WHERE id = ?';
    const [rows] = await pool.execute(query, [id]);
    const users = rows as User[];

    if (users.length === 0) {
      throw new Error(\`User with id \${id} not found\`);
    }

    return users[0];
  }

  // READ - Get user by email
  async getUserByEmail(email: string): Promise<User | null> {
    const query = 'SELECT * FROM users WHERE email = ?';
    const [rows] = await pool.execute(query, [email]);
    const users = rows as User[];
    return users.length > 0 ? users[0] : null;
  }

  // UPDATE - Update user information
  async updateUser(id: number, updates: Partial<Omit<User, 'id' | 'created_at' | 'updated_at'>>): Promise<User> {
    const fields: string[] = [];
    const values: any[] = [];

    if (updates.name !== undefined) {
      fields.push('name = ?');
      values.push(updates.name);
    }
    if (updates.email !== undefined) {
      fields.push('email = ?');
      values.push(updates.email);
    }
    if (updates.age !== undefined) {
      fields.push('age = ?');
      values.push(updates.age);
    }

    if (fields.length === 0) {
      throw new Error('No fields to update');
    }

    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const query = \`
      UPDATE users
      SET \${fields.join(', ')}
      WHERE id = ?
    \`;

    await pool.execute(query, values);
    return this.getUserById(id);
  }

  // DELETE - Delete a user
  async deleteUser(id: number): Promise<boolean> {
    const query = 'DELETE FROM users WHERE id = ?';
    const [result] = await pool.execute(query, [id]);
    return (result as any).affectedRows > 0;
  }

  // SEARCH - Find users by name
  async searchUsersByName(name: string): Promise<User[]> {
    const query = 'SELECT * FROM users WHERE name LIKE ? ORDER BY created_at DESC';
    const [rows] = await pool.execute(query, [\`%\${name}%\`]);
    return rows as User[];
  }

  // COUNT - Get total number of users
  async countUsers(): Promise<number> {
    const query = 'SELECT COUNT(*) as count FROM users';
    const [rows] = await pool.execute(query);
    const result = rows as any[];
    return result[0].count;
  }
}

export const userService = new UserService();
