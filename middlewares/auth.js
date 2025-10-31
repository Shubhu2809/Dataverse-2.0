/**
 * Authentication Middleware
 * Verifies JWT tokens and protects routes
 */

const jwt = require('jsonwebtoken');

/**
 * Authentication middleware function
 * Verifies JWT token from cookies and sets user data in request
 * 
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
function auth(req, res, next) {
    try {
        // Extract token from cookies
        const token = req.cookies.token;
        
        // Check if token exists
        if (!token) {
            return res.status(401).json({
                message: "You are not logged in"
            });
        }
        
        // Verify and decode the JWT token
        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
        
        // Add user data to request object for use in routes
        req.user = decodedToken;
        
        console.log('Authentication successful for user:', decodedToken.username);
        
        // Continue to next middleware/route handler
        return next();
        
    } catch (err) {
        console.error('Authentication failed:', err.message);
        
        // Return unauthorized error for invalid tokens
        return res.status(401).json({
            message: "Unauthorised"
        });
    }
}

module.exports = auth;