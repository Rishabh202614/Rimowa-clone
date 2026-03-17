const express = require("express");
const {
	createOrder,
	getMyOrders,
	getMyOrderById,
	getAllOrders,
	updateOrderStatus,
} = require("../controllers/orderController");
const { protect, restrictTo } = require("../middleware/authMiddleware");
const {
	createOrderValidator,
	updateOrderStatusValidator,
} = require("../validators/orderValidators");
const handleValidation = require("../middleware/validate");

const router = express.Router();

router.use(protect);
router.get("/", (req, res, next) => {
	if (req.user.role === "admin") {
		return getAllOrders(req, res, next);
	}

	return getMyOrders(req, res, next);
});
router.get("/:id", getMyOrderById);
router.post("/", createOrderValidator, handleValidation, createOrder);
router.patch(
	"/:id/status",
	restrictTo("admin"),
	updateOrderStatusValidator,
	handleValidation,
	updateOrderStatus
);

module.exports = router;
