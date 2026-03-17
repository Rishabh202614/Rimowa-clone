const crypto = require("crypto");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET || "change-me", {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

const buildAuthPayload = (user, token) => ({
  token,
  user: {
    id: user._id,
    email: user.email,
    firstName: user.firstName,
    lastName: user.lastName,
    phone: user.phone,
    country: user.country,
    role: user.role,
    isActive: user.isActive,
    isEmailVerified: user.isEmailVerified,
  },
});

const createToken = () => crypto.randomBytes(32).toString("hex");

const signup = asyncHandler(async (req, res) => {
  const { email, password, firstName, lastName, phone, country } = req.body;

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    throw new AppError("User already exists", 400);
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = createToken();

  const user = await User.create({
    email,
    password: hashedPassword,
    firstName: firstName || "",
    lastName: lastName || "",
    phone: phone || "",
    country: country || "",
    isEmailVerified: false,
    emailVerificationToken: verificationToken,
    emailVerificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000,
  });

  const token = signToken(user._id);
  const response = {
    message: "User created. Verify your email to fully activate your account.",
    ...buildAuthPayload(user, token),
  };

  if (process.env.NODE_ENV !== "production") {
    response.devEmailVerificationToken = verificationToken;
  }

  res.status(201).json(response);
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new AppError("Invalid credentials", 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError("Invalid credentials", 401);
  }

  if (!user.isActive) {
    throw new AppError("This account has been deactivated", 403);
  }

  if (!user.isEmailVerified) {
    throw new AppError("Please verify your email before logging in", 403);
  }

  const token = signToken(user._id);
  res.status(200).json({ message: "Login successful", ...buildAuthPayload(user, token) });
});

const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.params;

  const user = await User.findOne({
    emailVerificationToken: token,
    emailVerificationTokenExpiresAt: { $gt: Date.now() },
  });

  if (!user) {
    throw new AppError("Invalid or expired verification token", 400);
  }

  user.isEmailVerified = true;
  user.emailVerificationToken = null;
  user.emailVerificationTokenExpiresAt = null;
  await user.save();

  res.json({ message: "Email verified successfully" });
});

const resendVerificationEmail = asyncHandler(async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (user.isEmailVerified) {
    throw new AppError("Email already verified", 400);
  }

  const verificationToken = createToken();
  user.emailVerificationToken = verificationToken;
  user.emailVerificationTokenExpiresAt = Date.now() + 24 * 60 * 60 * 1000;
  await user.save();

  const response = { message: "Verification email token regenerated" };
  if (process.env.NODE_ENV !== "production") {
    response.devEmailVerificationToken = verificationToken;
  }

  res.json(response);
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ email: email.toLowerCase() });

  if (user) {
    const resetToken = createToken();
    user.passwordResetToken = resetToken;
    user.passwordResetTokenExpiresAt = Date.now() + 60 * 60 * 1000;
    await user.save();

    const payload = { message: "Password reset token created" };
    if (process.env.NODE_ENV !== "production") {
      payload.devPasswordResetToken = resetToken;
    }

    return res.json(payload);
  }

  return res.json({ message: "If the account exists, a reset token has been generated" });
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;

  const user = await User.findOne({
    passwordResetToken: token,
    passwordResetTokenExpiresAt: { $gt: Date.now() },
  });

  if (!user) {
    throw new AppError("Invalid or expired password reset token", 400);
  }

  user.password = await bcrypt.hash(password, 10);
  user.passwordResetToken = null;
  user.passwordResetTokenExpiresAt = null;
  await user.save();

  res.json({ message: "Password reset successful" });
});

module.exports = {
  signup,
  login,
  verifyEmail,
  resendVerificationEmail,
  forgotPassword,
  resetPassword,
};
