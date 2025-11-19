const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

module.exports.register = async (req, res, next) => {
  try {
    const { username, password, email, role = "user" } = req.body;
    console.log(username);
    //check that is there a same username exits
    const usernameCheck = await User.findOne({ username });
    if (usernameCheck) {
      return res.json({ msg: "Username already used", status: false });
    }

    //check that is there a same email exists
    const emailCheck = await User.findOne({ email });
    if (emailCheck) {
      return res.json({ msg: "Email already used", status: false });
    }

    //create hashed pass
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const user = await User.create({
      email,
      username,
      password: hashedPassword,
      role,
    });

    const userDetails = {
      username: user.username,
      _id: user._id,
      role: user.role,
    };

    const secretKey = "SSC";
    const payload = {
      userDetails,
    };
    const jwtToken = await jwt.sign(payload, secretKey);

    return res.status(201).json({ status: true, jwtToken, userDetails });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
      return res.json({ msg: "Email is not registered!", status: false });

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      return res.json({ msg: "Incorrect Password :(", status: false });

    const userDetails = {
      username: user.username,
      _id: user._id,
      role: user.role,
    };

    const secretKey = "SSC";
    const payload = {
      userDetails,
    };
    const jwtToken = await jwt.sign(payload, secretKey);

    return res.status(200).json({ status: true, jwtToken, userDetails });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, "username email role");
    return res.status(200).json({ status: true, users });
  } catch (error) {
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

// Delete user by ID
module.exports.deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Check if user exists
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ status: false, msg: "User not found" });
    }

    // Prevent deleting own account
    if (req.user._id.toString() === id) {
      return res
        .status(400)
        .json({ status: false, msg: "Cannot delete your own account" });
    }

    // Delete the user
    await User.findByIdAndDelete(id);

    return res.status(200).json({
      status: true,
      msg: "User deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting user:", error);
    return res.status(500).json({
      status: false,
      msg: "Error deleting user",
      error: error.message,
    });
  }
};
