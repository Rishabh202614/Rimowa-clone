const express = require("express");
const cors = require("cors");
const productsRouter = require("./routes/products");
const authRoutes = require("./routes/auth");

const app = express();
 
app.use(cors());
app.use(express.json());
app.use("/api", authRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/products", productsRouter);



module.exports = app;
