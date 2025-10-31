/**
 * DataVerse 2.0 Application
 * Next-generation cloud storage platform
 */

const express = require('express');
const userRouter = require('./routes/user.routes');
const dotenv = require('dotenv');
dotenv.config();
const connectToDB = require('./config/db');
connectToDB();
const cookieParser = require('cookie-parser');

const app = express();
const port = process.env.PORT || 3000;

const indexRouter = require('./routes/index.routes');

// View engine setup
app.set('view engine', 'ejs');

// Middleware setup
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes setup
app.use('/user', userRouter);
app.use('/', indexRouter);

// Start server
app.listen(port, () => {
    console.log('🚀 DataVerse 2.0 Server Started Successfully!');
    console.log('📡 Server Details:');
    console.log(`   Port: ${port}`);
    console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log('');
    console.log('🌐 Application URLs:');
    console.log(`   Local:    \x1b[36mhttp://localhost:${port}\x1b[0m`);
    console.log(`   Network:  \x1b[36mhttp://127.0.0.1:${port}\x1b[0m`);
    console.log('');
    console.log('💡 Click on the links above to open in browser');
    console.log('⏹️  Press Ctrl+C to stop the server');
    console.log('');
});