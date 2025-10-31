/**
 * User Model Schema
 * Defines the structure for user data in MongoDB
 */

const mongoose = require('mongoose');

/**
 * User Schema Definition
 * Contains user authentication and profile information
 */
const userSchema = new mongoose.Schema({
    // Username field - unique identifier for login
    username: {
        type: String,   
        required: true,
        trim: true,
        minlength: [3, 'Username must be at least 3 characters long'],
        maxlength: 20,
        lowercase: true,
        unique: true                                
    },
    
    // Email field - user's email address
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        minlength: [13, 'Email must be at least 13 characters long'],
        lowercase: true
    },
    
    // Password field - hashed password for security
    password: {
        type: String,
        required: true,
        minlength: [5, 'Password must be at least 5 characters long']
        // Note: No trim or lowercase for password to preserve hash integrity
    }
}, {
    // Add timestamps for created and updated dates
    timestamps: true
});

/**
 * Create and export User model
 */
const User = mongoose.model('user', userSchema);

module.exports = User;