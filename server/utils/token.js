const jwt = require('jsonwebtoken');
require('dotenv').config(); // Load environment variables from .env file

const JWT_SECRET_KEY_ACCESS_TOKEN = process.env.JWT_SECRET_KEY_ACCESS_TOKEN;
const JWT_SECRET_KEY_REFRESH_TOKEN = process.env.JWT_SECRET_KEY_REFRESH_TOKEN;

console.log('JWT Access Token Secret =', JWT_SECRET_KEY_ACCESS_TOKEN);

// Generate JWT token
exports.generateAccessAndRefreshToken = (payload) => {
    let token = jwt.sign(payload, JWT_SECRET_KEY_ACCESS_TOKEN, { expiresIn: '3m' });
    let refreshToken = jwt.sign(payload, JWT_SECRET_KEY_REFRESH_TOKEN, { expiresIn: '3m' });
    return { token, refreshToken };
};

// Verify JWT token
exports.verifyToken = (token) => {
    return new Promise((resolve, reject) => {
        jwt.verify(token, JWT_SECRET_KEY_ACCESS_TOKEN, (err, decoded) => {
            if (err) reject(err);
            else resolve(decoded);
        });
    });
};

// Refresh JWT token
exports.refreshToken = (refreshToken) => {
    return new Promise((resolve, reject) => {
        jwt.verify(refreshToken, JWT_SECRET_KEY_REFRESH_TOKEN, (err, decoded) => {
            if (err) reject(err);
            else {
                const { userId, isAdmin } = decoded;
                const newTokens = this.generateAccessAndRefreshToken({ userId, isAdmin });
                resolve(newTokens);
            }
        });
    });
};
