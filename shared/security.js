const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');

// CORS configuration
const corsOptions = {
    origin: process.env.NODE_ENV === 'production' 
        ? process.env.ALLOWED_ORIGINS.split(',') 
        : ['http://localhost:3000'],
    credentials: true,
    optionsSuccessStatus: 200
};

// Rate limiting configuration
const createRateLimiter = (windowMs, max, message) => {
    return rateLimit({
        windowMs,
        max,
        message: { error: message },
        standardHeaders: true,
        legacyHeaders: false
    });
};

// Security middleware setup
const securityMiddleware = (app) => {
    app.use(helmet({
        contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"]
        }
        }
    }));
    
    app.use(cors(corsOptions));
    
    // General rate limiting
    app.use(createRateLimiter(15 * 60 * 1000, 100, 'Too many requests from this IP'));
    
    // More strict rate limiting for auth routes
    app.use('/auth/', createRateLimiter(15 * 60 * 1000, 5, 'Too many authentication attempts'));
};

module.exports = { securityMiddleware, createRateLimiter, corsOptions };