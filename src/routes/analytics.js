const express = require("express");
const { getAnalytics } = require("../controllers/analyticsController");
const { protect, restrictTo } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, restrictTo("admin"), getAnalytics);

module.exports = router;
