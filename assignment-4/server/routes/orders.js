const router = require("express").Router();
const auth = require("../middleware/auth");
const Order = require("../models/Order");
const Product = require("../models/Product");

router.post("/", auth, async (req, res, next) => {
  try {
    const { items, delivery } = req.body || {};
    const validItems =
      Array.isArray(items) &&
      items.length > 0 &&
      items.every((i) => typeof i?.productId === "string" && Number.isInteger(i.quantity) && i.quantity > 0);
    const validDelivery = ["name", "email", "phone", "address"].every(
      (key) => typeof delivery?.[key] === "string" && delivery[key].trim()
    );
    if (!validItems || !validDelivery) {
      return res.status(400).json({ message: "Cart items and delivery details are required" });
    }

    // Prices come from the database, never from the browser
    const products = await Product.find({ id: { $in: items.map((i) => i.productId) } });
    const orderItems = [];
    for (const { productId, quantity } of items) {
      const product = products.find((p) => p.id === productId);
      if (!product) return res.status(400).json({ message: `Unknown product: ${productId}` });
      orderItems.push({ productId, name: product.name, price: product.price, quantity });
    }
    const total = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

    const order = await Order.create({ user: req.userId, items: orderItems, delivery, total });
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
