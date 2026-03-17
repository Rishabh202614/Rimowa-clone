const express = require("express");
const {
	getMe,
	updateMe,
	deleteMe,
	getUsers,
	updateUserStatus,
} = require("../controllers/userController");
const { protect, restrictTo } = require("../middleware/authMiddleware");
const handleValidation = require("../middleware/validate");
const {
	updateProfileValidator,
	updateUserStatusValidator,
} = require("../validators/userValidators");

const router = express.Router();

router.get("/", protect, restrictTo("admin"), getUsers);
router.get("/me", protect, getMe);
router.put("/me", protect, updateProfileValidator, handleValidation, updateMe);
router.delete("/me", protect, deleteMe);
router.patch(
	"/:id/status",
	protect,
	restrictTo("admin"),
	updateUserStatusValidator,
	handleValidation,
	updateUserStatus
);

module.exports = router;
