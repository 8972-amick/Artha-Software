import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.model.js';
import User from '../models/User.model.js';

dotenv.config();

// Create admin user: admin@artha.com / admin123
const adminUser = {
  name: 'Admin',
  email: 'admin@artha.com',
  password: 'admin123',
  role: 'admin',
};

const products = [
  {
    name: 'Artha Pro',
    slug: 'artha-pro',
    description: 'The complete productivity suite for modern teams.',
    shortDescription: 'Everything you need to streamline your workflow.',
    features: ['Unlimited projects', '100GB storage', 'Advanced analytics', 'Priority support'],
    price: 79,
    compareAtPrice: 99,
    plans: [
      { name: 'Starter', price: 29, features: ['5 projects', '10GB storage'], popular: false },
      { name: 'Pro', price: 79, features: ['Unlimited projects', '100GB storage'], popular: true },
      { name: 'Enterprise', price: 199, features: ['Everything', 'Unlimited'], popular: false },
    ],
    category: 'pro',
    version: '2.0',
    active: true,
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/artha');
    const existingAdmin = await User.findOne({ email: adminUser.email });
    if (!existingAdmin) {
      await User.create(adminUser);
      console.log('✅ Admin user created: admin@artha.com / admin123');
    }
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('✅ Seed completed. Products:', products.length);
  } catch (err) {
    console.error('Seed error:', err);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
