/**
 * Main Routes Handler
 * Handles home page, file upload, and download functionality
 */

const express = require('express');
const authMiddleware = require('../middlewares/auth');
const firebase = require('../config/firebase.config');
const router = express.Router();
const upload = require('../config/multer.config');
const fileModel = require('../models/files.models');

/**
 * Root Route - Landing Page
 * GET /
 */
router.get('/', (req, res) => {
    res.render('index');
});

/**
 * Home Page Route - Display user files
 * GET /home
 * Requires authentication
 */
router.get('/home', authMiddleware, async (req, res) => {
    try {
        console.log('User ID:', req.user.userId);
        
        // Fetch user's files from database
        const userFiles = await fileModel.find({ user: req.user.userId });
        
        console.log('Found files:', userFiles);
        console.log('Files count:', userFiles.length);
        
        // Render home page with user files
        res.render('home', { files: userFiles });
    } catch (error) {
        console.error('Error fetching user files:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

/**
 * File Upload Route
 * POST /upload
 * Requires authentication and file upload middleware
 */
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
    try {
        // Create new file record in database
        const newFile = await fileModel.create({
            path: req.file.path,
            originalName: req.file.originalname,
            user: req.user.userId
        });
        
        console.log('File uploaded successfully:', newFile.originalName);
        
        // Redirect back to home page
        res.redirect('/home');
    } catch (error) {
        console.error('Error uploading file:', error);
        res.status(500).json({ message: 'File upload failed' });
    }
});

/**
 * File Download Route
 * GET /download/:path
 * Requires authentication
 */
router.get('/download/:path', authMiddleware, async (req, res) => {
    try {
        const loggedInUserId = req.user.userId;
        const filePath = req.params.path;
        
        // Verify file ownership
        const file = await fileModel.findOne({ 
            path: filePath, 
            user: loggedInUserId 
        });
        
        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }
        
        // Generate signed URL for file download
        const signedUrl = await firebase.storage().bucket().file(filePath).getSignedUrl({
            action: 'read',
            expires: Date.now() + 15 * 60 * 1000 // 15 minutes
        });
        
        console.log('File download requested:', file.originalName);
        
        // Redirect to signed URL for download
        res.redirect(signedUrl[0]);
    } catch (error) {
        console.error('Error downloading file:', error);
        res.status(500).json({ message: 'File download failed' });
    }
});

/**
 * File Delete Route
 * DELETE /delete/:id
 * Requires authentication
 */
router.delete('/delete/:id', authMiddleware, async (req, res) => {
    try {
        const loggedInUserId = req.user.userId;
        const fileId = req.params.id;
        
        // Find and verify file ownership
        const file = await fileModel.findOne({ 
            _id: fileId, 
            user: loggedInUserId 
        });
        
        if (!file) {
            return res.status(404).json({ message: 'File not found' });
        }
        
        // Delete file from Firebase Storage
        try {
            await firebase.storage().bucket().file(file.path).delete();
            console.log('File deleted from Firebase Storage:', file.originalName);
        } catch (storageError) {
            console.warn('File not found in storage or already deleted:', storageError.message);
        }
        
        // Delete file record from database
        await fileModel.findByIdAndDelete(fileId);
        
        console.log('File deleted successfully:', file.originalName);
        res.json({ message: 'File deleted successfully' });
        
    } catch (error) {
        console.error('Error deleting file:', error);
        res.status(500).json({ message: 'File deletion failed' });
    }
});

module.exports = router;