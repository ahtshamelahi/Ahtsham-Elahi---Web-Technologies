const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const products = await Product.find();
    res.render('index', { title: 'ZeroLifeStyle', products });
  } catch (err) {
    next(err);
  }
});

router.get('/products/:id', (req, res) => {
  res.render('product', {
    title: 'Luna | ZeroLifeStyle',
    product: {
      name: 'Luna',
      price: 4999,
      category: 'Smart Watches',
      image: '/images/watch2.jpg',
      description: 'Most Popular',
      stock: 10
    }
  });
});

module.exports = router;
