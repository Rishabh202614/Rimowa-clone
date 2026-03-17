require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/rimowa-clone";
const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD || "";
const firstName = process.env.ADMIN_FIRST_NAME || "Admin";
const lastName = process.env.ADMIN_LAST_NAME || "User";

const run = async () => {
  if (!email || !password) {
    console.error("Missing ADMIN_EMAIL or ADMIN_PASSWORD in environment.");
    process.exit(1);
  }

  await mongoose.connect(MONGODB_URI);

  const hashedPassword = await bcrypt.hash(password, 10);
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    existingUser.password = hashedPassword;
    existingUser.role = "admin";
    existingUser.isActive = true;
    existingUser.isEmailVerified = true;
    existingUser.firstName = existingUser.firstName || firstName;
    existingUser.lastName = existingUser.lastName || lastName;
    existingUser.emailVerificationToken = null;
    existingUser.emailVerificationTokenExpiresAt = null;
    await existingUser.save();

    console.log(`Admin user updated: ${email}`);
  } else {
    await User.create({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role: "admin",
      isActive: true,
      isEmailVerified: true,
    });

    console.log(`Admin user created: ${email}`);
  }

  await mongoose.disconnect();
};

run().catch(async (error) => {
  console.error("Failed to bootstrap admin:", error.message);
  try {
    await mongoose.disconnect();
  } catch (disconnectError) {
    // no-op
  }
  process.exit(1);
});
