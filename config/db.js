/**
 * Database Configuration
 * MongoDB connection setup using Mongoose
 */

const mongoose = require('mongoose');

/**
 * Connect to MongoDB Database
 * Establishes connection to MongoDB using connection string from environment variables
 */
function connectToDB() {
    mongoose.connect(process.env.MONGO_URI)
        .then(() => {
            console.log('✅ Connected to MongoDB successfully');
        })
        .catch((error) => {
            console.error('❌ MongoDB connection failed:', error.message);
            process.exit(1); // Exit process if database connection fails
        });
}

/**
 * Handle MongoDB connection events
 */
mongoose.connection.on('connected', () => {
    console.log('📡 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (error) => {
    console.error('🔥 Mongoose connection error:', error);
});

mongoose.connection.on('disconnected', () => {
    console.log('📴 Mongoose disconnected from MongoDB');
});

/**
 * Graceful shutdown handling
 * Closes database connection when application terminates
 */
process.on('SIGINT', async () => {
    try {
        await mongoose.connection.close();
        console.log('🔒 MongoDB connection closed through app termination');
        process.exit(0);
    } catch (error) {
        console.error('Error closing MongoDB connection:', error);
        process.exit(1);
    }
});

module.exports = connectToDB;