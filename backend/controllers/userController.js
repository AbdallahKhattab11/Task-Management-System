// backend/controllers/userController.js

const asyncHandler = require("express-async-handler"); // Helper to handle exceptions in async routes
const User = require("../models/userModel");
const generateToken = require("../utils/generateToken");

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;

  // 1. Check if user already exists
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400); // Bad Request
    throw new Error("User already exists");
  }

  // 2. Create the user (password hashing is done in userModel.js 'pre-save' middleware)
  const user = await User.create({
    fullName,
    email,
    password,
  });

  if (user) {
    // 3. Send response with user data and JWT token
    res.status(201).json({
      // 201 Created
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePicture: user.profilePicture,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Invalid user data");
  }
});

// @desc    Authenticate user & get token
// @route   POST /api/users/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // 1. Find user by email
  const user = await User.findOne({ email });

  // 2. Check user and password match
  // The matchPassword method is defined in userModel.js
  if (user && (await user.matchPassword(password))) {
    // 3. Send response with user data and JWT token
    res.json({
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      profilePicture: user.profilePicture,
      token: generateToken(user._id),
    });
  } else {
    res.status(401); // Unauthorized
    throw new Error("Invalid Email or Password");
  }
});

module.exports = { registerUser, authUser };
