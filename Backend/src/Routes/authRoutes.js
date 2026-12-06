const express = require("express");
const router = express.Router();

const { registerUser, loginUser, getProfile, updateProfile, changePassword, forgotPassword, resetPassword } = require("../Controller/authController");
const { protect } = require("../Middleware/authMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);
router.put("/change-password", protect, changePassword);
module.exports = router;