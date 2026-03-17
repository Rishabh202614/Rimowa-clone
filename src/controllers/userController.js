const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const getMe = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("-password");
  res.json({ user });
});

const updateMe = asyncHandler(async (req, res) => {
  const allowedFields = ["firstName", "lastName", "phone", "country"];
  const updates = {};

  for (const key of allowedFields) {
    if (req.body[key] !== undefined) {
      updates[key] = req.body[key];
    }
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  }).select("-password");

  res.json({ message: "Profile updated", user });
});

const deleteMe = asyncHandler(async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.json({ message: "Account deleted" });
});

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json({ users });
});

const updateUserStatus = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { isActive } = req.body;

  const user = await User.findById(id).select("-password");
  if (!user) {
    throw new AppError("User not found", 404);
  }

  if (String(user._id) === String(req.user._id) && isActive === false) {
    throw new AppError("You cannot deactivate your own admin account", 400);
  }

  user.isActive = Boolean(isActive);
  await user.save();

  res.json({ message: "User status updated", user });
});

module.exports = {
  getMe,
  updateMe,
  deleteMe,
  getUsers,
  updateUserStatus,
};
