const express = require("express");
const router = express.Router();
const {
	login,
	signup,
	verifyEmail,
	resendVerificationEmail,
	forgotPassword,
	resetPassword,
} = require("../controllers/authController");
const handleValidation = require("../middleware/validate");
const {
	signupValidator,
	loginValidator,
	verifyEmailValidator,
	forgotPasswordValidator,
	resetPasswordValidator,
} = require("../validators/authValidators");

router.post("/signup", signupValidator, handleValidation, signup);
router.post("/login", loginValidator, handleValidation, login);
router.post(
	"/resend-verification",
	forgotPasswordValidator,
	handleValidation,
	resendVerificationEmail
);
router.get("/verify-email/:token", verifyEmailValidator, handleValidation, verifyEmail);
router.post("/forgot-password", forgotPasswordValidator, handleValidation, forgotPassword);
router.post(
	"/reset-password/:token",
	resetPasswordValidator,
	handleValidation,
	resetPassword
);

module.exports = router;
