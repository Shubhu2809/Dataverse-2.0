/**
 * Firebase Configuration
 * Initializes Firebase Admin SDK for cloud storage operations
 */

const Firebase = require("firebase-admin");

// Import service account credentials
const serviceAccount = require("../drive-clone-a4585-firebase-adminsdk-fbsvc-419a610dfe.json");

/**
 * Initialize Firebase Admin SDK
 * Configures Firebase with service account credentials and storage bucket
 */
const firebase = Firebase.initializeApp({
    // Service account credentials for authentication
    credential: Firebase.credential.cert(serviceAccount),
    
    // Firebase Storage bucket URL
    storageBucket: "drive-clone-a4585.firebasestorage.app"
});

console.log('Firebase initialized successfully');

module.exports = firebase;