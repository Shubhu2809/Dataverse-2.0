/**
 * File Model Schema
 * Defines the structure for file metadata in MongoDB
 */

const mongoose = require('mongoose');

/**
 * File Schema Definition
 * Contains file information and user association
 */
const fileSchema = new mongoose.Schema({
    // File path in Firebase Storage
    path: {
        type: String,
        required: [true, 'File path is required']
    },
    
    // Original filename as uploaded by user
    originalName: {
        type: String,
        required: [true, 'Original file name is required']
    },
    
    // Reference to the user who uploaded the file
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: [true, 'User reference is required']
    }
}, {
    // Add timestamps for created and updated dates
    timestamps: true
});

/**
 * Create and export File model
 */
const fileModel = mongoose.model('files', fileSchema);

module.exports = fileModel;