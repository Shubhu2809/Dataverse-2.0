/**
 * Multer Configuration for Firebase Storage
 * Handles file upload middleware with Firebase Storage integration
 */

const multer = require('multer');
const firebaseStorage = require('multer-firebase-storage');
const firebase = require('./firebase.config');
const serviceAccount = require('../drive-clone-a4585-firebase-adminsdk-fbsvc-419a610dfe');
const admin = require('firebase-admin');

/**
 * Configure Firebase Storage for Multer
 * Sets up storage engine to upload files directly to Firebase Storage
 */
const storage = firebaseStorage({
    // Firebase Admin credentials
    credentials: admin.credential.cert(serviceAccount),
    
    // Firebase Storage bucket name
    bucketName: 'drive-clone-a4585.firebasestorage.app'
});

/**
 * Initialize Multer with Firebase Storage
 * Creates upload middleware for handling file uploads
 */
const upload = multer({ 
    storage: storage,
    
    // Optional: Add file size limits
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    }
});

console.log('Multer configured with Firebase Storage');

module.exports = upload;