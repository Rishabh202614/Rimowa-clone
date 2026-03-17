const express = require("express");
const {
  getCart,
  upsertCartItem,
  removeCartItem,
  clearCart,
} = require("../controllers/cartController");
const { protect } = require("../middleware/authMiddleware");
const { addOrUpdateCartItemValidator } = require("../validators/cartValidators");
const handleValidation = require("../middleware/validate");

const router = express.Router();

router.use(protect);
router.get("/", getCart);
router.post("/items", addOrUpdateCartItemValidator, handleValidation, upsertCartItem);
router.put("/items", addOrUpdateCartItemValidator, handleValidation, upsertCartItem);
router.delete("/items/:productId", removeCartItem);
router.delete("/", clearCart);

module.exports = router;
