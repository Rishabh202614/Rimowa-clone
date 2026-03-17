const mongoose = require("mongoose");
const Product = require("../models/Product");
const staticProducts = require("../data/products");
const asyncHandler = require("../utils/asyncHandler");
const AppError = require("../utils/AppError");

const isMongoReady = () => mongoose.connection.readyState === 1;

const resolveProductImage = (imageUrl, productName = "Product") => {
  if (!imageUrl || !String(imageUrl).includes("via.placeholder.com")) {
    return imageUrl;
  }

  const safeName = String(productName).replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 900'><rect width='900' height='900' fill='#d7d2cb'/><text x='50%' y='50%' text-anchor='middle' dominant-baseline='middle' font-family='Arial, sans-serif' font-size='40' fill='#5f5f5f'>${safeName}</text></svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const normalizeProduct = (product) => {
  const plainProduct = typeof product?.toObject === "function" ? product.toObject() : product;

  return {
    ...plainProduct,
    image: resolveProductImage(plainProduct?.image, plainProduct?.name),
  };
};

const filterStaticProducts = (query) => {
  const { category, featured, q, minPrice, maxPrice } = query;
  let filteredProducts = staticProducts;

  if (category) {
    if (category === "new") {
      filteredProducts = filteredProducts.filter((product) => product.isNew);
    } else {
      filteredProducts = filteredProducts.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
    }
  }

  if (featured === "true") {
    filteredProducts = filteredProducts.filter((product) => product.isFeatured);
  }

  if (q) {
    const qLower = q.toLowerCase();
    filteredProducts = filteredProducts.filter(
      (product) =>
        product.name.toLowerCase().includes(qLower) ||
        product.description.toLowerCase().includes(qLower)
    );
  }

  if (minPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price >= Number(minPrice));
  }

  if (maxPrice !== undefined) {
    filteredProducts = filteredProducts.filter((product) => product.price <= Number(maxPrice));
  }

  return filteredProducts;
};

const getProducts = asyncHandler(async (req, res) => {
  const { category, featured, q, minPrice, maxPrice, sort = "newest", page = 1, limit = 50 } = req.query;

  if (!isMongoReady()) {
    return res.json(filterStaticProducts(req.query).map(normalizeProduct));
  }

  const filter = {};
  if (category) {
    if (category === "new") {
      filter.isNew = true;
    } else {
      filter.category = category.toLowerCase();
    }
  }

  if (featured === "true") {
    filter.isFeatured = true;
  }

  if (q) {
    filter.$or = [
      { name: { $regex: q, $options: "i" } },
      { description: { $regex: q, $options: "i" } },
    ];
  }

  if (minPrice !== undefined || maxPrice !== undefined) {
    filter.price = {};
    if (minPrice !== undefined) filter.price.$gte = Number(minPrice);
    if (maxPrice !== undefined) filter.price.$lte = Number(maxPrice);
  }

  const sortMap = {
    newest: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating_desc: { averageRating: -1 },
  };

  const safeLimit = Math.min(Number(limit) || 50, 100);
  const safePage = Math.max(Number(page) || 1, 1);

  const [products, total] = await Promise.all([
    Product.find(filter)
      .sort(sortMap[sort] || sortMap.newest)
      .skip((safePage - 1) * safeLimit)
      .limit(safeLimit),
    Product.countDocuments(filter),
  ]);

  return res.json({
    data: products.map(normalizeProduct),
    pagination: {
      page: safePage,
      limit: safeLimit,
      total,
      totalPages: Math.ceil(total / safeLimit) || 1,
    },
  });
});

const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (isMongoReady() && mongoose.Types.ObjectId.isValid(id)) {
    const product = await Product.findById(id);
    if (!product) {
      throw new AppError("Product not found", 404);
    }

    return res.json(normalizeProduct(product));
  }

  const numericId = Number(id);
  const product = staticProducts.find((item) => item.id === numericId);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  return res.json(normalizeProduct(product));
});

const createProduct = asyncHandler(async (req, res) => {
  if (!isMongoReady()) {
    throw new AppError("MongoDB is required for product management", 503);
  }

  const product = await Product.create(req.body);
  res.status(201).json({ message: "Product created", product });
});

const updateProduct = asyncHandler(async (req, res) => {
  if (!isMongoReady()) {
    throw new AppError("MongoDB is required for product management", 503);
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.json({ message: "Product updated", product });
});

const deleteProduct = asyncHandler(async (req, res) => {
  if (!isMongoReady()) {
    throw new AppError("MongoDB is required for product management", 503);
  }

  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  res.json({ message: "Product deleted" });
});

const addProductReview = asyncHandler(async (req, res) => {
  if (!isMongoReady()) {
    throw new AppError("MongoDB is required for product reviews", 503);
  }

  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw new AppError("Product not found", 404);
  }

  const existingReview = product.reviews.find(
    (review) => String(review.user) === String(req.user._id)
  );

  if (existingReview) {
    existingReview.rating = Number(rating);
    existingReview.comment = comment || "";
  } else {
    product.reviews.push({
      user: req.user._id,
      rating: Number(rating),
      comment: comment || "",
    });
  }

  product.recalculateRating();
  await product.save();

  res.status(201).json({ message: "Review saved", product });
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  addProductReview,
};
