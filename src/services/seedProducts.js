const Product = require("../models/Product");
const staticProducts = require("../data/products");

const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count > 0) {
    return;
  }

  const normalized = staticProducts.map((product) => ({
    name: product.name,
    category: product.category,
    price: product.price,
    description: product.description,
    image: product.image,
    colors: product.colors,
    material: product.material,
    size: product.size,
    isFeatured: product.isFeatured,
    isNew: product.isNew,
    stock: 100,
  }));

  await Product.insertMany(normalized);
  // eslint-disable-next-line no-console
  console.log(`Seeded ${normalized.length} products`);
};

module.exports = seedProducts;
