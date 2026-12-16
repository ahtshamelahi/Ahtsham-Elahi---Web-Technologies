const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: Number,
    badge: String,
    image: String,
    alt: String,
    discount: String,
    tagline: String,
    colors: [String],
    colorMore: String,
    rating: Number,
  },
  { versionKey: false }
);

module.exports = mongoose.model("Product", productSchema);
