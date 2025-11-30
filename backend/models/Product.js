const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Product = sequelize.define("Product", {
  name: DataTypes.STRING,
  description: DataTypes.TEXT,
  price: DataTypes.FLOAT,
  imageUrl: DataTypes.STRING,
  category: DataTypes.STRING,
  sizes: DataTypes.STRING // store as "S,M,L,XL"
});

module.exports = Product;
