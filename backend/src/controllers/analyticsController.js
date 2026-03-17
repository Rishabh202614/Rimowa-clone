const Product = require("../models/Product");
const Order = require("../models/Order");
const User = require("../models/User");
const { getAnalyticsSnapshot } = require("../middleware/analytics");
const asyncHandler = require("../utils/asyncHandler");

const DELIVERED_STATUS = "delivered";
const REFUND_STATUSES = ["cancelled", "refunded"];

// $addFields stage that computes gross/discount/net on already-filtered documents.
// Kept as a shared object to avoid repetition.
const revenueAddFields = {
  $addFields: {
    grossAmount: { $ifNull: ["$totalAmount", 0] },
    discountAmount: { $ifNull: ["$discount", 0] },
    netAmount: {
      $let: {
        vars: {
          diff: {
            $subtract: [
              { $ifNull: ["$totalAmount", 0] },
              { $ifNull: ["$discount", 0] },
            ],
          },
        },
        in: { $cond: [{ $lt: ["$$diff", 0] }, 0, "$$diff"] },
      },
    },
  },
};

// Match on the indexed `status` field FIRST so MongoDB can use the compound
// index { status: 1, createdAt: -1 } and avoid a full collection scan.
// The $addFields stage runs only on the already-filtered subset.
const buildDeliveredPipeline = (...stages) => [
  { $match: { status: DELIVERED_STATUS } },
  revenueAddFields,
  ...stages,
];

const buildRefundPipeline = (...stages) => [
  { $match: { status: { $in: REFUND_STATUSES } } },
  revenueAddFields,
  ...stages,
];

// Standalone so it can be called independently without re-running the full
// revenue overview aggregation.
const getRevenueByCategoryData = () =>
  Order.aggregate(
    buildDeliveredPipeline(
      { $unwind: "$items" },
      {
        $lookup: {
          from: "products",
          localField: "items.product",
          foreignField: "_id",
          // Only fetch the category field — avoids pulling the full document
          // across every matched order item.
          pipeline: [{ $project: { category: 1 } }],
          as: "product",
        },
      },
      { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
      {
        $group: {
          _id: { $ifNull: ["$product.category", "uncategorized"] },
          revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
          unitsSold: { $sum: "$items.quantity" },
        },
      },
      { $sort: { revenue: -1 } },
      {
        $project: {
          _id: 0,
          category: "$_id",
          revenue: { $round: ["$revenue", 2] },
          unitsSold: 1,
        },
      }
    )
  );

const getRevenueOverviewData = async () => {
  const [deliveredSummary, refundSummary, revenueByCategory] = await Promise.all([
    Order.aggregate(
      buildDeliveredPipeline({
        $group: {
          _id: null,
          totalRevenue: { $sum: "$grossAmount" },
          totalDiscounts: { $sum: "$discountAmount" },
          deliveredOrders: { $sum: 1 },
        },
      })
    ),
    Order.aggregate(
      buildRefundPipeline({
        $group: {
          _id: null,
          totalRefunds: { $sum: "$netAmount" },
        },
      })
    ),
    getRevenueByCategoryData(),
  ]);

  const totalRevenue = deliveredSummary[0]?.totalRevenue || 0;
  const totalDiscounts = deliveredSummary[0]?.totalDiscounts || 0;
  const totalRefunds = refundSummary[0]?.totalRefunds || 0;
  const deliveredOrders = deliveredSummary[0]?.deliveredOrders || 0;
  const netRevenue = Math.max(totalRevenue - totalDiscounts - totalRefunds, 0);
  const averageOrderValue = deliveredOrders ? totalRevenue / deliveredOrders : 0;

  return {
    summary: {
      totalRevenue: Number(totalRevenue.toFixed(2)),
      netRevenue: Number(netRevenue.toFixed(2)),
      averageOrderValue: Number(averageOrderValue.toFixed(2)),
      totalDiscounts: Number(totalDiscounts.toFixed(2)),
      totalRefunds: Number(totalRefunds.toFixed(2)),
      deliveredOrders,
    },
    revenueByCategory,
  };
};

const getMonthlyRevenueData = () =>
  Order.aggregate(
    buildDeliveredPipeline(
      {
        $group: {
          _id: {
            year: { $year: "$createdAt" },
            month: { $month: "$createdAt" },
          },
          totalRevenue: { $sum: "$grossAmount" },
          netRevenue: { $sum: "$netAmount" },
          discounts: { $sum: "$discountAmount" },
          orders: { $sum: 1 },
        },
      },
      { $sort: { "_id.year": 1, "_id.month": 1 } },
      {
        $project: {
          _id: 0,
          month: {
            $concat: [
              { $toString: "$_id.year" },
              "-",
              {
                $cond: [
                  { $lt: ["$_id.month", 10] },
                  { $concat: ["0", { $toString: "$_id.month" }] },
                  { $toString: "$_id.month" },
                ],
              },
            ],
          },
          totalRevenue: { $round: ["$totalRevenue", 2] },
          netRevenue: { $round: ["$netRevenue", 2] },
          discounts: { $round: ["$discounts", 2] },
          orders: 1,
        },
      }
    )
  );

const getTopProductsData = () =>
  Order.aggregate(
    buildDeliveredPipeline(
      { $unwind: "$items" },
      {
        $group: {
          _id: { productId: "$items.product", name: "$items.name" },
          revenue: { $sum: { $multiply: ["$items.price", "$items.quantity"] } },
          unitsSold: { $sum: "$items.quantity" },
        },
      },
      { $sort: { revenue: -1 } },
      { $limit: 8 },
      {
        $lookup: {
          from: "products",
          localField: "_id.productId",
          foreignField: "_id",
          pipeline: [{ $project: { category: 1 } }],
          as: "product",
        },
      },
      { $unwind: { path: "$product", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 0,
          productId: "$_id.productId",
          name: "$_id.name",
          category: { $ifNull: ["$product.category", "uncategorized"] },
          revenue: { $round: ["$revenue", 2] },
          unitsSold: 1,
        },
      }
    )
  );

const getTopCustomersData = async () => {
  const docs = await Order.aggregate(
    buildDeliveredPipeline(
      {
        $group: {
          _id: "$user",
          grossRevenue: { $sum: "$grossAmount" },
          discountTotal: { $sum: "$discountAmount" },
          totalSpent: { $sum: "$netAmount" },
          ordersCount: { $sum: 1 },
        },
      },
      { $sort: { totalSpent: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          pipeline: [{ $project: { firstName: 1, lastName: 1, email: 1 } }],
          as: "customer",
        },
      },
      { $unwind: { path: "$customer", preserveNullAndEmptyArrays: true } },
      {
        $project: {
          _id: 0,
          userId: "$_id",
          firstName: { $ifNull: ["$customer.firstName", ""] },
          lastName: { $ifNull: ["$customer.lastName", ""] },
          email: { $ifNull: ["$customer.email", "Unknown customer"] },
          grossRevenue: { $round: ["$grossRevenue", 2] },
          discountTotal: { $round: ["$discountTotal", 2] },
          totalSpent: { $round: ["$totalSpent", 2] },
          ordersCount: 1,
        },
      }
    )
  );

  return docs.map((c) => ({
    ...c,
    name: `${c.firstName} ${c.lastName}`.trim() || c.email,
  }));
};

const getRevenueAnalytics = asyncHandler(async (req, res) => {
  res.json(await getRevenueOverviewData());
});

const getMonthlyRevenue = asyncHandler(async (req, res) => {
  res.json({ monthlyRevenue: await getMonthlyRevenueData() });
});

const getTopProducts = asyncHandler(async (req, res) => {
  // Use independent data functions — no double-aggregation for revenueByCategory.
  const [topProducts, revenueByCategory] = await Promise.all([
    getTopProductsData(),
    getRevenueByCategoryData(),
  ]);
  res.json({ topProducts, revenueByCategory });
});

const getTopCustomers = asyncHandler(async (req, res) => {
  res.json({ topCustomers: await getTopCustomersData() });
});

const getAnalytics = asyncHandler(async (req, res) => {
  const [
    totalProducts,
    totalOrders,
    totalUsers,
    revenueOverview,
    monthlyRevenue,
    topProducts,
    topCustomers,
  ] = await Promise.all([
    Product.countDocuments(),
    Order.countDocuments(),
    User.countDocuments(),
    getRevenueOverviewData(),
    getMonthlyRevenueData(),
    getTopProductsData(),
    getTopCustomersData(),
  ]);

  res.json({
    summary: {
      totalProducts,
      totalOrders,
      totalUsers,
      ...revenueOverview.summary,
    },
    revenueByCategory: revenueOverview.revenueByCategory,
    monthlyRevenue,
    topProducts,
    topCustomers,
    requests: getAnalyticsSnapshot(),
  });
});

module.exports = {
  getAnalytics,
  getRevenueAnalytics,
  getMonthlyRevenue,
  getTopProducts,
  getTopCustomers,
};
