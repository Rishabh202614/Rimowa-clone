const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { createRazorpayOrder, verifyPayment } = require("../controllers/paymentController");

// POST /api/payment/create-order — create a Razorpay order (requires auth + non-empty cart)
router.post("/create-order", protect, createRazorpayOrder);

// POST /api/payment/verify — verify payment signature and persist DB order
router.post("/verify", protect, verifyPayment);

module.exports = router;
