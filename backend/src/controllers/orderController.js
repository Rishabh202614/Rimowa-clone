const Cart = require("../models/Cart");
const Order = require("../models/Order");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress } = req.body;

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
  const requestedDiscount = Number(req.body.discount ?? 0);
  const discount = Number.isFinite(requestedDiscount) ? Math.max(requestedDiscount, 0) : 0;

  const order = await Order.create({
    user: req.user._id,
    items,
    totalAmount,
    discount,
    shippingAddress,
  });

  cart.items = [];
  await cart.save();

  res.status(201).json({ message: "Order created", order });
});

const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ orders });
});

const getMyOrderById = asyncHandler(async (req, res) => {
  const query = req.user.role === "admin"
    ? { _id: req.params.id }
    : { _id: req.params.id, user: req.user._id };

  const order = await Order.findOne(query).populate("user", "firstName lastName email");
  if (!order) {
    throw new AppError("Order not found", 404);
  }

  res.json({ order });
});

const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("user", "firstName lastName email role isActive")
    .sort({ createdAt: -1 });

  res.json({ orders });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate(
    "user",
    "firstName lastName email role isActive"
  );

  if (!order) {
    throw new AppError("Order not found", 404);
  }

  order.status = String(req.body.status).toLowerCase();
  await order.save();

  res.json({ message: "Order status updated", order });
});

module.exports = {
  createOrder,
  getMyOrders,
  getMyOrderById,
  getAllOrders,
  updateOrderStatus,
};
