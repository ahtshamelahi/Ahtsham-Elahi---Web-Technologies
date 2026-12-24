require('dotenv').config();

const path = require('path');
const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.render('index', { title: 'ZeroLifeStyle' });
});

app.get('/products/:id', (req, res) => {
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

const mongoUri = process.env.MONGO_URI;
if (!mongoUri) {
  console.error('MONGO_URI is missing from .env');
  process.exit(1);
}

mongoose
  .connect(mongoUri)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB. Check MONGO_URI and that MongoDB is running.');
    console.error(err.message);
    process.exit(1);
  });
