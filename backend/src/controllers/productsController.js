const products = require("../data/products");

const getProducts = (req, res) => {
  const { category, featured } = req.query;
  
  let filteredProducts = products;
  
  // Filter by category
  if (category) {
    if (category === "new") {
      // Return products marked as new
      filteredProducts = filteredProducts.filter((product) => product.isNew);
    } else {
      // Filter by specific category
      filteredProducts = filteredProducts.filter(
        (product) => product.category.toLowerCase() === category.toLowerCase()
      );
    }
  }
  
  // Filter by featured status if provided
  if (featured === "true") {
    filteredProducts = filteredProducts.filter((product) => product.isFeatured);
  }
  
  res.json(filteredProducts);
};

const getProductById = (req, res) => {
  const productId = Number(req.params.id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  return res.json(product);
};

module.exports = {
  getProducts,
  getProductById,
};
