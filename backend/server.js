require("dotenv").config();
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/products", require("./routes/products"));
app.use("/orders", require("./routes/orders"));

sequelize.sync().then(() => {
  console.log("Database Synced");
  app.listen(process.env.PORT, () => console.log("Server running"));
});
