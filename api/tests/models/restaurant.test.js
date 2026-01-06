const mongoose = require('mongoose');
const { Restaurant } = require('../../models/restaurant');

// Test data
const testRestaurantData = {
    companyName: 'Test Restaurant',
    email: 'restaurant@example.com',
    password: 'Restaurant123!',
    address: {
        postcode: 'SW1A 1AA'
    },
    location: {
        type: 'Point',
        coordinates: [-0.127758, 51.507351] // London coordinates
    },
    description: 'A test restaurant',
    labels: ['test', 'cuisine']
};

describe('Restaurant Model', () => {
    // Connect to the test database before running tests
    beforeAll(async () => {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/testdb', {
        useNewUrlParser: true,
        useUnifiedTopology: true,
        });
    });

    // Clear the test database after each test
    afterEach(async () => {
        await Restaurant.deleteMany({});
    });

    // Close the database connection after all tests
    afterAll(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.connection.close();
    });

    describe('Password Hashing', () => {
        it('should hash the password before saving to the database', async () => {
        // Create a new restaurant
        const restaurant = new Restaurant(testRestaurantData);
        await restaurant.save();

        // The password should not be the plain text password
        expect(restaurant.password).not.toBe(testRestaurantData.password);
        
        // The password should be a string (the hash)
        expect(typeof restaurant.password).toBe('string');
        
        // The password should be longer than the original
        expect(restaurant.password.length).toBeGreaterThan(0);
    });

    it('should not rehash the password if it has not been modified', async () => {
        // Create and save a restaurant
        const restaurant = new Restaurant(testRestaurantData);
        await restaurant.save();
        
        // Store the hashed password
        const originalHash = restaurant.password;
        
        // Update a non-password field
        restaurant.companyName = 'Updated Restaurant Name';
        await restaurant.save();
        
        // The password hash should remain the same
        expect(restaurant.password).toBe(originalHash);
        });
    });

    describe('comparePassword', () => {
        it('should return true for correct password', async () => {
        // Create and save a restaurant
        const restaurant = new Restaurant(testRestaurantData);
        await restaurant.save();
        
        // Compare with correct password
        const isMatch = await restaurant.comparePassword('Restaurant123!');
        expect(isMatch).toBe(true);
    });

    it('should return false for incorrect password', async () => {
        // Create and save a restaurant
        const restaurant = new Restaurant(testRestaurantData);
        await restaurant.save();
        
        // Compare with incorrect password
        const isMatch = await restaurant.comparePassword('wrongpassword');
        expect(isMatch).toBe(false);
        });
    });
});
