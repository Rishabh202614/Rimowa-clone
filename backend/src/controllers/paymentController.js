const crypto = require("crypto");
const Razorpay = require("razorpay");
const Cart = require("../models/Cart");
const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const getRazorpayInstance = () => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    throw new AppError("Payment service is not configured", 503);
  }

  return new Razorpay({ key_id: keyId, key_secret: keySecret });
};

// POST /api/payment/create-order
// Creates a Razorpay order (not a DB order yet) so the client can open the checkout popup.
const createRazorpayOrder = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || !cart.items.length) {
    throw new AppError("Cart is empty", 400);
  }

  const totalAmount = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const requestedDiscount = Number(req.body.discount ?? 0);
  const discount = Number.isFinite(requestedDiscount) ? Math.max(requestedDiscount, 0) : 0;
  const amountAfterDiscount = Math.max(totalAmount - discount, 0);

  // Razorpay requires amount in smallest currency unit (paise for INR)
  const amountInPaise = Math.round(amountAfterDiscount * 100);

  const razorpay = getRazorpayInstance();
  let razorpayOrder;
  try {
    razorpayOrder = await razorpay.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: `rcpt_${req.user._id}_${Date.now()}`,
    });
  } catch (rzpErr) {
    const msg = rzpErr?.error?.description || rzpErr?.message || "Payment gateway error";
    throw new AppError(`Payment gateway error: ${msg}`, 502);
  }

  res.json({
    razorpay_order_id: razorpayOrder.id,
    amount: razorpayOrder.amount,
    currency: razorpayOrder.currency,
    key_id: process.env.RAZORPAY_KEY_ID,
  });
});

// POST /api/payment/verify
// Verifies Razorpay HMAC signature, then creates the DB order and clears the cart.
const verifyPayment = asyncHandler(async (req, res) => {
  const {
    razorpay_payment_id,
    razorpay_order_id,
    razorpay_signature,
    shippingAddress,
    discount,
  } = req.body;

  if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !shippingAddress) {
    throw new AppError("Missing required payment verification fields", 400);
  }

  const { line1, city, country, postalCode } = shippingAddress;
  if (!line1 || !city || !country || !postalCode) {
    throw new AppError("Incomplete shipping address", 400);
  }

  // Verify HMAC-SHA256 signature
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keySecret) {
    throw new AppError("Payment service is not configured", 503);
  }

  const body = `${razorpay_order_id}|${razorpay_payment_id}`;
  const expectedSignature = crypto
    .createHmac("sha256", keySecret)
    .update(body)
    .digest("hex");

  if (expectedSignature !== razorpay_signature) {
    throw new AppError("Payment verification failed: invalid signature", 400);
  }

  // Fetch cart to build order items
  const cart = await Cart.findOne({ user: req.user._id }).populate("items.product");
  if (!cart || !cart.items.length) {
    throw new AppError("Cart is empty", 400);
  }

  const items = cart.items.map((item) => ({
    product: item.product._id,
    name: item.product.name,
    price: item.product.price,
    quantity: item.quantity,
  }));

  const totalAmount = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const requestedDiscount = Number(discount ?? 0);
  const validDiscount = Number.isFinite(requestedDiscount) ? Math.max(requestedDiscount, 0) : 0;

  // Create the confirmed order in MongoDB
  const order = await Order.create({
    user: req.user._id,
    items,
    totalAmount,
    discount: validDiscount,
    status: "paid",
    shippingAddress: { line1, city, country, postalCode },
    paymentId: razorpay_payment_id,
    razorpayOrderId: razorpay_order_id,
    paymentStatus: "paid",
    paymentMethod: "razorpay",
  });

  // Clear cart after successful payment
  cart.items = [];
  await cart.save();

  res.status(201).json({ message: "Payment verified and order placed", order });
});

module.exports = { createRazorpayOrder, verifyPayment };
