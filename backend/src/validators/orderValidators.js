const { body } = require("express-validator");

const createOrderValidator = [
  body("shippingAddress.line1").notEmpty().withMessage("Shipping line1 is required"),
  body("shippingAddress.city").notEmpty().withMessage("Shipping city is required"),
  body("shippingAddress.country").notEmpty().withMessage("Shipping country is required"),
  body("shippingAddress.postalCode")
    .notEmpty()
    .withMessage("Shipping postalCode is required"),
  body("discount")
    .optional()
    .isFloat({ min: 0 })
    .withMessage("Discount must be a non-negative number"),
];

const updateOrderStatusValidator = [
  body("status")
    .trim()
    .toLowerCase()
    .isIn(["pending", "paid", "shipped", "delivered", "cancelled", "refunded"])
    .withMessage("Invalid order status"),
];

module.exports = { createOrderValidator, updateOrderStatusValidator };
