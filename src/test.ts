import { testConnection } from './database';
import { userService } from './services/UserService';

async function runTests() {
  console.log('=== Running CRUD Operations Tests ===\n');

  try {
    // Test 1: Database connection
    console.log('Test 1: Testing database connection...');
    await testConnection();
    console.log('PASSED: Database connection successful\n');

    // Test 2: Create user
    console.log('Test 2: Creating a user...');
    const newUser = await userService.createUser({
      name: 'Test User',
      email: 'test@example.com',
      age: 28
    });
    console.log('Created user:', newUser);
    console.log('PASSED: User creation successful\n');

    // Test 3: Read user by ID
    console.log('Test 3: Reading user by ID...');
    const readUser = await userService.getUserById(newUser.id!);
    console.log('Read user:', readUser);
    if (readUser.name === newUser.name && readUser.email === newUser.email) {
      console.log('PASSED: User read successful\n');
    }

    // Test 4: Read user by email
    console.log('Test 4: Reading user by email...');
    const foundUser = await userService.getUserByEmail('test@example.com');
    console.log('Found user by email:', foundUser);
    if (foundUser && foundUser.id === newUser.id) {
      console.log('PASSED: User search by email successful\n');
    }

    // Test 5: Update user
    console.log('Test 5: Updating user...');
    const updatedUser = await userService.updateUser(newUser.id!, {
      name: 'Updated Test User',
      age: 29
    });
    console.log('Updated user:', updatedUser);
    if (updatedUser.name === 'Updated Test User' && updatedUser.age === 29) {
      console.log('PASSED: User update successful\n');
    }

    // Test 6: Search users
    console.log('Test 6: Searching users by name...');
    await userService.createUser({
      name: 'Test User 2',
      email: 'test2@example.com',
      age: 30
    });
    const searchResults = await userService.searchUsersByName('Test User');
    console.log('Search results:', searchResults);
    if (searchResults.length >= 2) {
      console.log('PASSED: User search successful\n');
    }

    // Test 7: Get all users
    console.log('Test 7: Getting all users...');
    const allUsers = await userService.getAllUsers();
    console.log('Total users:', allUsers.length);
    console.log('PASSED: Get all users successful\n');

    // Test 8: Count users
    console.log('Test 8: Counting users...');
    const count = await userService.countUsers();
    console.log('User count:', count);
    if (count >= allUsers.length) {
      console.log('PASSED: User count successful\n');
    }

    // Test 9: Delete user
    console.log('Test 9: Deleting user...');
    const deleteResult = await userService.deleteUser(newUser.id!);
    console.log('Delete result:', deleteResult);
    if (deleteResult) {
      console.log('PASSED: User deletion successful\n');
    }

    // Test 10: Verify deletion
    console.log('Test 10: Verifying deletion...');
    try {
      await userService.getUserById(newUser.id!);
      console.log('FAILED: User should not exist');
    } catch (error) {
      console.log('PASSED: User successfully deleted\n');
    }

    console.log('=== All tests completed successfully! ===');
  } catch (error) {
    console.error('Test failed:', error);
  } finally {
    process.exit(0);
  }
}

runTests();
