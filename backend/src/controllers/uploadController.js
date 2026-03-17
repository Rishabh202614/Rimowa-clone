const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");
const { uploadImage } = require("../utils/cloudinary");

const uploadAdminImage = asyncHandler(async (req, res) => {
  const { imageData, imageName } = req.body || {};

  if (!imageData || typeof imageData !== "string") {
    throw new AppError("imageData is required", 400);
  }

  if (!imageData.startsWith("data:image/")) {
    throw new AppError("Only image files are supported", 400);
  }

  const uploaded = await uploadImage(imageData, imageName);
  res.status(201).json(uploaded);
});

module.exports = {
  uploadAdminImage,
};
