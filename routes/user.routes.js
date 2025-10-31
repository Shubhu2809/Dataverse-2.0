/**
 * User Authentication Routes
 * Handles user registration, login, and logout functionality
 */

const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const userModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

/**
 * Registration Page Route
 * GET /user/register
 */
router.get('/register', (req, res) => {
    res.render('register', { error: null });
});

/**
 * User Registration Route
 * POST /user/register
 * Validates input and creates new user account
 */
router.post('/register',
    // Input validation middleware
    body('email').trim().isEmail().isLength({ min: 13 }),
    body('password').trim().isLength({ min: 5 }),
    body('username').trim().isLength({ min: 3 }),
    async (req, res) => {
        try {
            // Check for validation errors
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.render('register', {
                    error: 'Please check your input: ' + errors.array().map(err => err.msg).join(', ')
                });
            }

            const { email, username, password } = req.body;
            
            console.log('Registration data:', { email, username, password: '***' });

            // Hash password for security
            const hashPassword = await bcrypt.hash(password, 10);
            console.log('Password hashed successfully, length:', hashPassword.length);
            
            // Create new user in database
            const newUser = await userModel.create({
                email,
                username,
                password: hashPassword
            });
            
            console.log('New user registered:', username);
            console.log('Stored password hash length:', newUser.password.length);
            
            // Render success page
            res.render('success');
        } catch (error) {
            console.error('Registration error:', error);
            let errorMessage = 'Registration failed';
            
            if (error.code === 11000) {
                if (error.keyPattern.username) {
                    errorMessage = 'Username already exists. Please choose a different username.';
                } else if (error.keyPattern.email) {
                    errorMessage = 'Email already exists. Please use a different email.';
                }
            }
            
            res.render('register', { error: errorMessage });
        }
    }
);

/**
 * Login Page Route
 * GET /user/login
 */
router.get('/login', (req, res) => {
    res.render('login', { error: null });
});

/**
 * User Login Route
 * POST /user/login
 * Validates credentials and creates session
 */
router.post('/login',
    // Input validation middleware
    body('username').trim().isLength({ min: 3 }),
    body('password').trim().isLength({ min: 5 }),
    async (req, res) => {
        try {
            // Check for validation errors
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.status(400).json({
                    errors: errors.array(),
                    message: 'Invalid input data'
                });
            }

            const { username, password } = req.body;
            console.log('Login attempt:', { username, password });

            // Find user in database
            const user = await userModel.findOne({ username: username });
            console.log('User found:', user ? 'Yes' : 'No');
            
            if (!user) {
                return res.render('login', {
                    error: 'Username or password is incorrect'
                });
            }

            // Verify password
            console.log('Stored password hash:', user.password);
            const passwordMatch = await bcrypt.compare(password, user.password);
            console.log('Password match:', passwordMatch);
            
            if (!passwordMatch) {
                return res.render('login', {
                    error: 'Username or password is incorrect'
                });
            }

            // Generate JWT token for session management
            const token = jwt.sign(
                {
                    userId: user._id,
                    email: user.email,
                    username: user.username
                },
                process.env.JWT_SECRET
            );

            console.log('User logged in successfully:', username);
            
            // Set authentication cookie and redirect to home
            res.cookie('token', token);
            res.redirect('/home');
        } catch (error) {
            console.error('Login error:', error);
            res.status(500).json({ message: 'Login failed' });
        }
    }
);

/**
 * User Logout Route
 * GET /user/logout
 * Clears session and redirects to login
 */
router.get('/logout', (req, res) => {
    // Clear authentication cookie
    res.clearCookie('token');
    console.log('User logged out');
    
    // Redirect to login page
    res.redirect('/');
});

module.exports = router;