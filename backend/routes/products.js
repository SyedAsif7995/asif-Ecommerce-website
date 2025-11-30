const express = require("express");
const { Product } = require("../models");
const router = express.Router();

router.get("/", async (req, res) => {
  const { q, category, size, min, max, page = 1, limit = 10 } = req.query;

  const where = {};

  if (q) where.name = { like: `%${q}%` };
  if (category) where.category = category;
  if (min || max) where.price = {};
  if (min) where.price.gt = min;
  if (max) where.price.lt = max;

  const data = await Product.findAll({
    where,
    offset: (page - 1) * limit,
    limit,
  });

  res.json(data);
});

module.exports = router;
