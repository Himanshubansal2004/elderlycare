const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");

const router = express.Router();

router.post("/register", registerUser); // User registration route
router.post("/login", loginUser); // User login route

module.exports = router;
