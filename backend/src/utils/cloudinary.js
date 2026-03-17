const { v2: cloudinary } = require("cloudinary");
const AppError = require("./AppError");

let isConfigured = false;

const configureCloudinary = () => {
  if (isConfigured) {
    return;
  }

  const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;

  if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
    throw new AppError("Cloudinary is not configured", 500);
  }

  cloudinary.config({
    cloud_name: CLOUDINARY_CLOUD_NAME,
    api_key: CLOUDINARY_API_KEY,
    api_secret: CLOUDINARY_API_SECRET,
  });

  isConfigured = true;
};

const uploadImage = async (imageData, fileName = "product-image") => {
  configureCloudinary();

  const folder = process.env.CLOUDINARY_FOLDER || "rimowa-clone/products";
  const safeBaseName = String(fileName)
    .replace(/\.[^/.]+$/, "")
    .replace(/[^a-zA-Z0-9-_]/g, "-")
    .slice(0, 40) || "product-image";

  const result = await cloudinary.uploader.upload(imageData, {
    folder,
    resource_type: "image",
    public_id: `${safeBaseName}-${Date.now()}`,
  });

  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
};

module.exports = {
  uploadImage,
};
