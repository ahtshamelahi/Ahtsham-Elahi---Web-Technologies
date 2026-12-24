require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('./models/Product');

const products = [
  {
    name: 'Luna',
    price: 4999,
    category: 'Smart Watches',
    image: '/images/watch2.jpg',
    description: 'AMOLED smartwatch with Bluetooth calling and all-day battery.',
    stock: 18
  },
  {
    name: 'Qube',
    price: 5999,
    category: 'Smart Watches',
    image: '/images/watch3.jpg',
    description: 'Square-face smartwatch with fitness tracking and always-on display.',
    stock: 3
  },
  {
    name: 'Vortex',
    price: 6499,
    category: 'Smart Watches',
    image: '/images/watch1.jpg',
    description: 'Sport smartwatch with AMOLED display and GPS-ready workouts.',
    stock: 12
  },
  {
    name: 'Aura',
    price: 5499,
    category: 'Smart Watches',
    image: '/images/watch1.jpg',
    description: 'Lightweight smartwatch built for Bluetooth calling and sleep tracking.',
    stock: 0
  },
  {
    name: 'Gravity',
    price: 2999,
    category: 'Earbuds',
    image: '/images/watch1.jpg',
    description: 'In-ear buds with heavy bass drivers and a compact charging case.',
    stock: 25
  },
  {
    name: 'Rover Pro',
    price: 3499,
    category: 'Earbuds',
    image: '/images/watch4.jpg',
    description: 'True wireless earbuds with up to 70 hours of total playtime.',
    stock: 4
  },
  {
    name: 'Sonic Pro',
    price: 3999,
    category: 'Earbuds',
    image: '/images/watch1.jpg',
    description: 'ANC earbuds with a dedicated mic for clear calls.',
    stock: 14
  },
  {
    name: 'Blaze Pods',
    price: 2899,
    category: 'Earbuds',
    image: '/images/watch4.jpg',
    description: 'Low-latency gaming earbuds with an RGB charging case.',
    stock: 8
  },
  {
    name: 'Studio Pro',
    price: 8999,
    category: 'Headphones',
    image: '/images/watch3.jpg',
    description: 'Over-ear headphones with Hi-Res audio, deep bass and ANC.',
    stock: 9
  },
  {
    name: 'Aero Wave',
    price: 5999,
    category: 'Headphones',
    image: '/images/watch1.jpg',
    description: 'Wireless headphones with comfort cushions and 50-hour battery life.',
    stock: 2
  },
  {
    name: 'Bassline 400',
    price: 4999,
    category: 'Headphones',
    image: '/images/watch2.jpg',
    description: 'Foldable travel headphones with a lightweight frame.',
    stock: 16
  },
  {
    name: 'Pulse Gaming',
    price: 5499,
    category: 'Headphones',
    image: '/images/watch4.jpg',
    description: 'Surround-sound gaming headset with a detachable boom mic.',
    stock: 0
  },
  {
    name: 'Boom Mini',
    price: 3999,
    category: 'Speakers',
    image: '/images/watch4.jpg',
    description: 'Pocket-size Bluetooth speaker with 360 bass sound.',
    stock: 20
  },
  {
    name: 'Rave Partybox',
    price: 8999,
    category: 'Speakers',
    image: '/images/watch2.jpg',
    description: 'IPX7 party speaker with an RGB light show.',
    stock: 7
  },
  {
    name: 'Vibe 360',
    price: 4499,
    category: 'Speakers',
    image: '/images/watch1.jpg',
    description: 'Portable speaker with dual pairing for stereo sound sync.',
    stock: 1
  },
  {
    name: 'Echo Soundbar',
    price: 9999,
    category: 'Speakers',
    image: '/images/watch3.jpg',
    description: 'Home cinema soundbar with 24-hour playtime.',
    stock: 11
  },
  {
    name: 'Bolt 10,000mAh',
    price: 2999,
    category: 'Power Banks',
    image: '/images/watch2.jpg',
    description: 'Slim 10,000mAh power bank with 22.5W fast charging.',
    stock: 30
  },
  {
    name: 'MagPower Pro',
    price: 4999,
    category: 'Power Banks',
    image: '/images/watch3.jpg',
    description: 'MagSafe wireless power bank for snap-and-charge charging.',
    stock: 5
  },
  {
    name: 'Titan 20,000mAh',
    price: 7499,
    category: 'Power Banks',
    image: '/images/watch1.jpg',
    description: '20,000mAh PD 3.0 power bank that can charge a laptop over USB-C.',
    stock: 6
  },
  {
    name: 'ReadyCharge',
    price: 3299,
    category: 'Power Banks',
    image: '/images/watch4.jpg',
    description: '10,000mAh power bank with built-in Lightning and USB-C cables.',
    stock: 0
  }
];

async function seed() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI is missing from .env');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    await Product.deleteMany({});
    await Product.insertMany(products);

    const count = await Product.countDocuments();
    console.log(`Seed complete. Inserted ${count} products.`);
  } catch (err) {
    console.error('Seed failed.');
    console.error(err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
