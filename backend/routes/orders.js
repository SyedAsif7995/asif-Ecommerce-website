const express = require("express");
const auth = require("../middleware/auth");
const nodemailer = require("nodemailer");
const { Order, OrderItem, Product } = require("../models");
const router = express.Router();

router.post("/checkout", auth, async (req, res) => {
  const { items } = req.body;

  let total = 0;

  const order = await Order.create({ userId: req.userId });

  for (const it of items) {
    const product = await Product.findByPk(it.productId);

    total += product.price * it.qty;

    await OrderItem.create({
      orderId: order.id,
      productName: product.name,
      size: it.size,
      qty: it.qty,
      price: product.price
    });
  }

  order.totalPrice = total;
  await order.save();

  res.json({ success: true, order });
});

module.exports = router;
