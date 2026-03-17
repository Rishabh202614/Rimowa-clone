const { body, param } = require("express-validator");

const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

const signupValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password")
    .matches(passwordRegex)
    .withMessage(
      "Password must have at least 8 chars, including 1 uppercase, 1 lowercase and 1 number"
    ),
  body("firstName").optional().isLength({ max: 60 }),
  body("lastName").optional().isLength({ max: 60 }),
  body("phone").optional().isLength({ max: 30 }),
  body("country").optional().isLength({ max: 60 }),
];

const loginValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

const verifyEmailValidator = [
  param("token").notEmpty().withMessage("Verification token is required"),
];

const forgotPasswordValidator = [
  body("email").isEmail().withMessage("Valid email is required"),
];

const resetPasswordValidator = [
  param("token").notEmpty().withMessage("Reset token is required"),
  body("password")
    .matches(passwordRegex)
    .withMessage(
      "Password must have at least 8 chars, including 1 uppercase, 1 lowercase and 1 number"
    ),
];

module.exports = {
  signupValidator,
  loginValidator,
  verifyEmailValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
};
