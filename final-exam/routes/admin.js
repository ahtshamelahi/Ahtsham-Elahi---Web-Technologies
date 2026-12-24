const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');

const router = express.Router();
const { CATEGORIES } = Product;

function validationMessages(err) {
  if (!err || err.name !== 'ValidationError') {
    return null;
  }
  return Object.values(err.errors).map((e) => e.message);
}

function productFieldsFromBody(body) {
  return {
    name: typeof body.name === 'string' ? body.name : '',
    price: body.price,
    category: typeof body.category === 'string' ? body.category : '',
    image: typeof body.image === 'string' ? body.image : '',
    description: typeof body.description === 'string' ? body.description : '',
    stock: body.stock
  };
}

function renderProductNotFound(res) {
  return res.status(404).render('404', {
    title: 'Product not found',
    message: 'Product not found'
  });
}

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

router.get('/login', (req, res) => {
  if (req.session && req.session.isAdmin) {
    return res.redirect('/admin/products');
  }

  const flashErrors = res.locals.error || [];
  res.render('admin/login', {
    title: 'Admin Login | ZeroLifeStyle',
    error: flashErrors.length ? flashErrors[0] : null
  });
});

router.post('/login', (req, res) => {
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (adminPassword && password === adminPassword) {
    req.session.isAdmin = true;
    return res.redirect('/admin/products');
  }

  return res.status(401).render('admin/login', {
    title: 'Admin Login | ZeroLifeStyle',
    error: 'Invalid password'
  });
});

router.use(requireAdmin);

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }
    res.clearCookie('connect.sid');
    return res.redirect('/admin/login');
  });
});

router.get('/products', async (req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.render('admin/products', {
      title: 'Admin Products | ZeroLifeStyle',
      products,
      success: res.locals.success || []
    });
  } catch (err) {
    next(err);
  }
});

router.get('/products/new', (req, res) => {
  res.render('admin/form', {
    title: 'Add product | ZeroLifeStyle',
    heading: 'Add product',
    action: '/admin/products',
    product: {
      name: '',
      price: '',
      category: '',
      image: '',
      description: '',
      stock: 10
    },
    categories: CATEGORIES,
    errors: []
  });
});

router.post('/products', async (req, res, next) => {
  const fields = productFieldsFromBody(req.body);

  try {
    await Product.create(fields);
    req.flash('success', 'Product created');
    return res.redirect('/admin/products');
  } catch (err) {
    const errors = validationMessages(err);
    if (errors) {
      return res.status(422).render('admin/form', {
        title: 'Add product | ZeroLifeStyle',
        heading: 'Add product',
        action: '/admin/products',
        product: fields,
        categories: CATEGORIES,
        errors
      });
    }
    return next(err);
  }
});

router.get('/products/:id/edit', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return renderProductNotFound(res);
    }

    const product = await Product.findById(id);
    if (!product) {
      return renderProductNotFound(res);
    }

    res.render('admin/form', {
      title: 'Edit product | ZeroLifeStyle',
      heading: 'Edit product',
      action: '/admin/products/' + product._id,
      product,
      categories: CATEGORIES,
      errors: []
    });
  } catch (err) {
    next(err);
  }
});

router.post('/products/:id', async (req, res, next) => {
  const { id } = req.params;
  const fields = productFieldsFromBody(req.body);

  if (!isValidObjectId(id)) {
    return renderProductNotFound(res);
  }

  try {
    const product = await Product.findByIdAndUpdate(id, fields, {
      runValidators: true,
      new: true
    });

    if (!product) {
      return renderProductNotFound(res);
    }

    req.flash('success', 'Product updated');
    return res.redirect('/admin/products');
  } catch (err) {
    const errors = validationMessages(err);
    if (errors) {
      return res.status(422).render('admin/form', {
        title: 'Edit product | ZeroLifeStyle',
        heading: 'Edit product',
        action: '/admin/products/' + id,
        product: { _id: id, ...fields },
        categories: CATEGORIES,
        errors
      });
    }
    return next(err);
  }
});

router.post('/products/:id/delete', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidObjectId(id)) {
      return renderProductNotFound(res);
    }

    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return renderProductNotFound(res);
    }

    req.flash('success', 'Product deleted');
    return res.redirect('/admin/products');
  } catch (err) {
    next(err);
  }
});

module.exports = router;
