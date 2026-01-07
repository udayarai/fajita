const mongoose = require('mongoose');
const Customer = require('../../models/customer');

// Test data
const testCustomerData = {
    firstName: 'Test',
    lastName: 'User',
    email: 'test@example.com',
    password: 'password123',
    address: {
        postcode: 'SW1A 1AA'
    }
};

describe('Customer Model', () => {
  // Connect to the test database before running tests
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/testdb', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        });
    });

  // Clear the test database after each test
    afterEach(async () => {
        await Customer.deleteMany({});
    });

  // Close the database connection after all tests
    afterAll(async () => {
        await mongoose.connection.dropDatabase();
        await mongoose.connection.close();
    });

    describe('Password Hashing', () => {
        it('should hash the password before saving to the database', async () => {
        // Create a new customer
        const customer = new Customer(testCustomerData);
        await customer.save();

        // The password should not be the plain text password
        expect(customer.password).not.toBe(testCustomerData.password);
        
        // The password should be a string (the hash)
        expect(typeof customer.password).toBe('string');
        
        // The password should be longer than the original
        expect(customer.password.length).toBeGreaterThan(0);
    });

    it('should not rehash the password if it has not been modified', async () => {
        // Create and save a customer
        const customer = new Customer(testCustomerData);
        await customer.save();
        
        // Store the hashed password
        const originalHash = customer.password;
        
        // Update a non-password field
        customer.firstName = 'UpdatedName';
        await customer.save();
        
        // The password hash should remain the same
        expect(customer.password).toBe(originalHash);
        });
    });

    describe('comparePassword', () => {
        it('should return true for correct password', async () => {
        // Create and save a customer
        const customer = new Customer(testCustomerData);
        await customer.save();
        
        // Compare with correct password
        const isMatch = await customer.comparePassword('password123');
        expect(isMatch).toBe(true);
        });

        it('should return false for incorrect password', async () => {
        // Create and save a customer
        const customer = new Customer(testCustomerData);
        await customer.save();
        
        // Compare with incorrect password
        const isMatch = await customer.comparePassword('wrongpassword');
        expect(isMatch).toBe(false);
        });
    });
    });
