const router = require("express").Router();
const Product = require("../models/Product");

router.get("/", async (req, res, next) => {
  try {
    res.status(200).json(await Product.find().select("-_id"));
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const product = await Product.findOne({ id: req.params.id }).select("-_id");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
