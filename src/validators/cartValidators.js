const { body } = require("express-validator");

const addOrUpdateCartItemValidator = [
  body("productId").notEmpty().withMessage("productId is required"),
  body("quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("quantity must be at least 1"),
];

module.exports = { addOrUpdateCartItemValidator };
