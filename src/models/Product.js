const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, lowercase: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    colors: [{ type: String, trim: true }],
    material: { type: String, trim: true },
    size: { type: String, trim: true },
    isFeatured: { type: Boolean, default: false },
    isNew: { type: Boolean, default: false },
    stock: { type: Number, default: 0, min: 0 },
    reviews: [reviewSchema],
    averageRating: { type: Number, default: 0 },
  },
  { timestamps: true, suppressReservedKeysWarning: true }
);

productSchema.methods.recalculateRating = function recalculateRating() {
  if (!this.reviews.length) {
    this.averageRating = 0;
    return;
  }

  const total = this.reviews.reduce((sum, r) => sum + r.rating, 0);
  this.averageRating = Number((total / this.reviews.length).toFixed(2));
};

module.exports = mongoose.model("Product", productSchema);
