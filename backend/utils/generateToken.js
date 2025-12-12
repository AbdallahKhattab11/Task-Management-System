// backend/utils/generateToken.js

const jwt = require("jsonwebtoken");

const generateToken = (id) => {
  // Sign the token with the user's ID and the secret key from .env
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d", // The token will expire after 30 days
  });
};

module.exports = generateToken;
