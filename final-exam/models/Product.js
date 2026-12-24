const mongoose = require('mongoose');

const CATEGORIES = [
  'Smart Watches',
  'Earbuds',
  'Headphones',
  'Speakers',
  'Power Banks'
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be below 0']
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: {
        values: CATEGORIES,
        message: 'Category is not valid'
      }
    },
    image: {
      type: String
    },
    description: {
      type: String
    },
    stock: {
      type: Number,
      min: [0, 'Stock cannot be below 0'],
      default: 10
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
module.exports.CATEGORIES = CATEGORIES;
