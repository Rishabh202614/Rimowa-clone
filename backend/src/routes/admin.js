const express = require("express");
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productsController");
const { getUsers, updateUserStatus } = require("../controllers/userController");
const { getAllOrders, updateOrderStatus } = require("../controllers/orderController");
const {
  getAnalytics,
  getRevenueAnalytics,
  getMonthlyRevenue,
  getTopProducts,
  getTopCustomers,
} = require("../controllers/analyticsController");
const { uploadAdminImage } = require("../controllers/uploadController");
const { protect, restrictTo } = require("../middleware/authMiddleware");
const handleValidation = require("../middleware/validate");
const { createOrUpdateProductValidator } = require("../validators/productValidators");
const { updateUserStatusValidator } = require("../validators/userValidators");
const { updateOrderStatusValidator } = require("../validators/orderValidators");

const router = express.Router();

router.use(protect, restrictTo("admin"));

router.get("/products", getProducts);
router.get("/products/:id", getProductById);
router.post("/products", createOrUpdateProductValidator, handleValidation, createProduct);
router.put("/products/:id", createOrUpdateProductValidator, handleValidation, updateProduct);
router.delete("/products/:id", deleteProduct);
router.post("/upload/image", uploadAdminImage);

router.get("/orders", getAllOrders);
router.patch(
  "/orders/:id/status",
  updateOrderStatusValidator,
  handleValidation,
  updateOrderStatus
);

router.get("/users", getUsers);
router.patch(
  "/users/:id/status",
  updateUserStatusValidator,
  handleValidation,
  updateUserStatus
);

router.get("/analytics/revenue", getRevenueAnalytics);
router.get("/analytics/monthly-revenue", getMonthlyRevenue);
router.get("/analytics/top-products", getTopProducts);
router.get("/analytics/top-customers", getTopCustomers);
router.get("/analytics", getAnalytics);

module.exports = router;