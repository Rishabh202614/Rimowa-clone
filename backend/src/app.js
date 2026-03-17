const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const productsRouter = require("./routes/products");
const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const cartRoutes = require("./routes/cart");
const orderRoutes = require("./routes/orders");
const analyticsRoutes = require("./routes/analytics");
const adminRoutes = require("./routes/admin");
const paymentRoutes = require("./routes/payment");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const { trackAnalytics } = require("./middleware/analytics");

const app = express();

// React dev server proxy and production gateways can set X-Forwarded-For.
// Configure trust proxy so express-rate-limit can derive client IP correctly.
const trustProxy = process.env.TRUST_PROXY;
if (trustProxy === undefined) {
  app.set("trust proxy", 1);
} else if (trustProxy === "true" || trustProxy === "false") {
  app.set("trust proxy", trustProxy === "true");
} else {
  const trustProxyNumber = Number(trustProxy);
  app.set("trust proxy", Number.isNaN(trustProxyNumber) ? 1 : trustProxyNumber);
}

app.use(helmet());
const buildCorsOrigin = () => {
  const raw = process.env.CORS_ORIGIN;
  const configuredOrigins = raw
    ? raw.split(",").map((o) => o.trim()).filter(Boolean)
    : [];

  // Always include both local dev frontends unless explicitly in production.
  const devOrigins = process.env.NODE_ENV === "production"
    ? []
    : ["http://localhost:3000", "http://localhost:3001"];

  const origins = Array.from(new Set([...configuredOrigins, ...devOrigins]));
  if (!origins.length) return "*";
  return origins.length === 1 ? origins[0] : origins;
};

app.use(
  cors({
    origin: buildCorsOrigin(),
  })
);
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(trackAnalytics);

app.use("/api", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/payment", paymentRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use("/api/products", productsRouter);
app.use(notFound);
app.use(errorHandler);

module.exports = app;
