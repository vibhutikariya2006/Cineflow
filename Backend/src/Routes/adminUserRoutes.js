
const express = require("express");
const { adminOnly, protect } = require("../Middleware/authMiddleware");
const { getAllUsers, updateUserRole, deleteUser } = require("../Controller/adminUserController");


const router = express.Router();

router.get("/", protect, adminOnly, getAllUsers);
router.patch("/:id/role", protect, adminOnly, updateUserRole);
router.delete("/:id", protect, adminOnly, deleteUser);

module.exports = router;
