const { body, param } = require("express-validator");

const productIdParamValidator = [
  param("id").notEmpty().withMessage("Product id is required"),
];

const createOrUpdateProductValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("category").notEmpty().withMessage("Category is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be >= 0"),
  body("description").notEmpty().withMessage("Description is required"),
  body("image").notEmpty().withMessage("Image is required"),
  body("stock").optional().isInt({ min: 0 }).withMessage("Stock must be >= 0"),
];

const reviewValidator = [
  body("rating").isInt({ min: 1, max: 5 }).withMessage("Rating must be 1-5"),
  body("comment").optional().isLength({ max: 500 }),
];

module.exports = {
  productIdParamValidator,
  createOrUpdateProductValidator,
  reviewValidator,
};
