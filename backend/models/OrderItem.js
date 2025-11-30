const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const OrderItem = sequelize.define("OrderItem", {
  productName: DataTypes.STRING,
  size: DataTypes.STRING,
  qty: DataTypes.INTEGER,
  price: DataTypes.FLOAT
});

module.exports = OrderItem;
