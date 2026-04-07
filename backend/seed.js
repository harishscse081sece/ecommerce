/**
 * Seed Script — Run once to populate the database with sample data.
 * Usage: node seed.js
 */
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');

const sampleProducts = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium sound quality with 30-hour battery life and active noise cancellation.',
    price: 149.99,
    category: 'Electronics',
    stock: 25,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
  },
  {
    name: 'Slim Fit Casual T-Shirt',
    description: 'Comfortable 100% cotton t-shirt available in multiple colors.',
    price: 24.99,
    category: 'Clothing',
    stock: 100,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
  },
  {
    name: 'JavaScript: The Good Parts',
    description: 'A must-read book for every JavaScript developer.',
    price: 34.99,
    category: 'Books',
    stock: 50,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=300&fit=crop',
  },
  {
    name: 'Smart LED Desk Lamp',
    description: 'Adjustable brightness and color temperature with USB charging port.',
    price: 49.99,
    category: 'Home',
    stock: 30,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop',
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip, eco-friendly yoga mat with alignment lines.',
    price: 39.99,
    category: 'Sports',
    stock: 45,
    image: 'https://images.unsplash.com/photo-1601925228008-f5e4c5e5e5e5?w=400&h=300&fit=crop',
  },
  {
    name: 'Vitamin C Serum',
    description: 'Brightening face serum with 20% Vitamin C for glowing skin.',
    price: 29.99,
    category: 'Beauty',
    stock: 60,
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop',
  },
  {
    name: 'Mechanical Gaming Keyboard',
    description: 'RGB backlit mechanical keyboard with tactile switches.',
    price: 89.99,
    category: 'Electronics',
    stock: 20,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop',
  },
  {
    name: 'Running Shoes Pro',
    description: 'Lightweight and breathable running shoes with cushioned sole.',
    price: 79.99,
    category: 'Sports',
    stock: 35,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
  },
];

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  // Clear existing data
  await User.deleteMany();
  await Product.deleteMany();

  // Create admin user
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@shopzone.com',
    password: 'admin123',
    role: 'admin',
  });
  console.log('Admin created: admin@shopzone.com / admin123');

  // Create sample customer
  await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user123',
    role: 'user',
  });
  console.log('User created: john@example.com / user123');

  // Create products linked to admin
  await Product.insertMany(sampleProducts.map((p) => ({ ...p, createdBy: admin._id })));
  console.log(`${sampleProducts.length} products seeded`);

  console.log('\n✅ Database seeded successfully!');
  process.exit(0);
};

seed().catch((err) => { console.error(err); process.exit(1); });
