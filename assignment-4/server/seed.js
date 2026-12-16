require("dotenv").config();
const mongoose = require("mongoose");
const connectDB = require("./db");
const Product = require("./models/Product");
const products = require("./data/products.json");

const seed = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Inserted ${products.length} products`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seed();
