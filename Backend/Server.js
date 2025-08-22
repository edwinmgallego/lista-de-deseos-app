const express = require("express");
const sequelize = require("./config/db");
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const wishlistRoutes = require("./routes/wishlist");
require("dotenv").config();
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/wishlist", wishlistRoutes);


sequelize.sync({ force: false }).then(() => {
  console.log("✅ Base de datos sincronizada");
  app.listen(process.env.PORT, () =>
    console.log(`🚀 Servidor en puerto ${process.env.PORT}`)
  );
});
