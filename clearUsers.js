/**
 * Clear Users Script
 * Removes all users from database to fix password hash issues
 */

require('dotenv').config();
const mongoose = require('mongoose');
const userModel = require('./models/user.model');

async function clearUsers() {
    try {
        // Connect to database
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');
        
        // Delete all users
        const result = await userModel.deleteMany({});
        console.log(`Deleted ${result.deletedCount} users`);
        
        console.log('All users cleared. You can now register fresh users with proper password hashing.');
        
        // Close connection
        await mongoose.connection.close();
        console.log('Database connection closed');
        
    } catch (error) {
        console.error('Error clearing users:', error);
    }
}

clearUsers();