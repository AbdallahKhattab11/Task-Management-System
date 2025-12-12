// backend/routes/userRoutes.js

const express = require("express");
const { registerUser, authUser } = require("../controllers/userController");
const router = express.Router();

// POST /api/users/register -> handles user creation
router.post("/register", registerUser);

// POST /api/users/login -> handles user authentication and token issuance
router.post("/login", authUser);

module.exports = router;
