const express = require("express");
const {
	getProducts,
	getProductById,
	createProduct,
	updateProduct,
	deleteProduct,
	addProductReview,
} = require("../controllers/productsController");
const { protect, restrictTo } = require("../middleware/authMiddleware");
const handleValidation = require("../middleware/validate");
const {
	createOrUpdateProductValidator,
	reviewValidator,
} = require("../validators/productValidators");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", protect, restrictTo("admin"), createOrUpdateProductValidator, handleValidation, createProduct);
router.put("/:id", protect, restrictTo("admin"), createOrUpdateProductValidator, handleValidation, updateProduct);
router.delete("/:id", protect, restrictTo("admin"), deleteProduct);
router.post("/:id/reviews", protect, reviewValidator, handleValidation, addProductReview);

module.exports = router;
