const { body } = require("express-validator");

const updateProfileValidator = [
  body("firstName").optional().isLength({ max: 60 }).withMessage("First name too long"),
  body("lastName").optional().isLength({ max: 60 }).withMessage("Last name too long"),
  body("phone").optional().isLength({ max: 30 }).withMessage("Phone too long"),
  body("country").optional().isLength({ max: 60 }).withMessage("Country too long"),
];

const updateUserStatusValidator = [
  body("isActive").isBoolean().withMessage("isActive must be a boolean"),
];

module.exports = { updateProfileValidator, updateUserStatusValidator };
