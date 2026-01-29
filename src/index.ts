import { testConnection } from './database';
import { userService } from './services/UserService';
import { User } from './models/User';

async function main() {
  try {
    // Test database connection
    await testConnection();

    console.log('\n=== Starting MySQL CRUD Operations Demo ===\n');

    // Create users
    console.log('1. Creating users...');
    const user1 = await userService.createUser({
      name: 'John Doe',
      email: 'john@example.com',
      age: 25
    });
    console.log('Created user 1:', user1);

    const user2 = await userService.createUser({
      name: 'Jane Smith',
      email: 'jane@example.com',
      age: 30
    });
    console.log('Created user 2:', user2);

    const user3 = await userService.createUser({
      name: 'Bob Johnson',
      email: 'bob@example.com',
      age: 35
    });
    console.log('Created user 3:', user3);

    // Get all users
    console.log('\n2. Getting all users...');
    const allUsers = await userService.getAllUsers();
    console.log('All users:', allUsers);

    // Get user by ID
    console.log('\n3. Getting user by ID...');
    const user = await userService.getUserById(user1.id!);
    console.log('User by ID:', user);

    // Update user
    console.log('\n4. Updating user...');
    const updatedUser = await userService.updateUser(user1.id!, {
      age: 26,
      email: 'john.doe@example.com'
    });
    console.log('Updated user:', updatedUser);

    // Search users by name
    console.log('\n5. Searching users by name...');
    const foundUsers = await userService.searchUsersByName('John');
    console.log('Users found:', foundUsers);

    // Count users
    console.log('\n6. Counting users...');
    const userCount = await userService.countUsers();
    console.log('Total users:', userCount);

    // Delete user
    console.log('\n7. Deleting user...');
    const deleteResult = await userService.deleteUser(user2.id!);
    console.log('User deleted:', deleteResult);

    // Get all users after deletion
    console.log('\n8. Getting all users after deletion...');
    const remainingUsers = await userService.getAllUsers();
    console.log('Remaining users:', remainingUsers);

    // Final count
    console.log('\n9. Final user count...');
    const finalCount = await userService.countUsers();
    console.log('Final user count:', finalCount);

    console.log('\n=== Demo completed successfully! ===');
  } catch (error) {
    console.error('Error:', error);
  } finally {
    process.exit(0);
  }
}

main();
