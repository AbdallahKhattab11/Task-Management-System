// backend/models/userModel.js

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs"); // Import bcrypt for password hashing

const userSchema = mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // Ensure no two users share the same email
    },
    password: {
      type: String,
      required: true,
    },
    profilePicture: {
      type: String,
      default: "", // Optional: Will hold the URL for the user's profile image
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt fields automatically
  }
);

// Method to compare entered password with hashed password in DB
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Pre-save middleware: Hash the password before saving a new user or updating the password
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    // If password is not being modified, move to the next middleware
    next();
  }

  // Generate a salt and hash the password
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const User = mongoose.model("User", userSchema);

module.exports = User;
