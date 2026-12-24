const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const router = express.Router();

const PAGE_SIZE = 8;
const LOW_STOCK = 5;

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildQueryString(params, page) {
  const search = new URLSearchParams();
  if (params.q) search.set('q', params.q);
  if (params.category) search.set('category', params.category);
  if (params.sort) search.set('sort', params.sort);
  search.set('page', String(page));
  return '/?' + search.toString() + '#products';
}

router.get('/', async (req, res, next) => {
  try {
    const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    let sort = typeof req.query.sort === 'string' ? req.query.sort : 'newest';
    if (sort !== 'price_asc' && sort !== 'price_desc') {
      sort = 'newest';
    }

    const filter = {};
    if (q) {
      filter.name = { $regex: escapeRegex(q), $options: 'i' };
    }
    if (category) {
      filter.category = category;
    }

    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') {
      sortOption = { price: 1 };
    } else if (sort === 'price_desc') {
      sortOption = { price: -1 };
    }

    const total = await Product.countDocuments(filter);
    const lastPage = Math.max(1, Math.ceil(total / PAGE_SIZE));

    let page = parseInt(req.query.page, 10);
    if (!Number.isInteger(page) || page < 1) {
      page = 1;
    }
    if (page > lastPage) {
      page = lastPage;
    }

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip((page - 1) * PAGE_SIZE)
      .limit(PAGE_SIZE);

    const categories = await Product.distinct('category');
    const query = { q, category, sort };

    res.render('index', {
      title: 'ZeroLifeStyle',
      products,
      categories,
      q,
      category,
      sort,
      page,
      lastPage,
      total,
      showing: products.length,
      lowStock: LOW_STOCK,
      pageUrl: function (pageNum) {
        return buildQueryString(query, pageNum);
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get('/products/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).render('404', {
        title: 'Product not found',
        message: 'Product not found'
      });
    }

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).render('404', {
        title: 'Product not found',
        message: 'Product not found'
      });
    }

    res.render('product', {
      title: product.name + ' | ZeroLifeStyle',
      product
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
