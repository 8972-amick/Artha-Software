import User from '../models/User.model.js';
import Product from '../models/Product.model.js';
import Order from '../models/Order.model.js';
import Contact from '../models/Contact.model.js';
import Blog from '../models/Blog.model.js';

export const getStats = async (req, res) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);

  const [
    usersCount,
    productsCount,
    ordersCount,
    contactsCount,
    revenueResult,
    paidOrdersCount,
    newUsersThisMonth,
    newOrdersThisMonth,
    revenueThisMonth,
    newUsersLastMonth,
    newOrdersLastMonth,
    revenueLastMonth,
  ] = await Promise.all([
    User.countDocuments(),
    Product.countDocuments(),
    Order.countDocuments(),
    Contact.countDocuments(),
    Order.aggregate([{ $match: { status: 'paid' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    Order.countDocuments({ status: 'paid' }),
    User.countDocuments({ createdAt: { $gte: startOfMonth } }),
    Order.countDocuments({ status: 'paid', createdAt: { $gte: startOfMonth } }),
    Order.aggregate([{ $match: { status: 'paid', createdAt: { $gte: startOfMonth } } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
    User.countDocuments({ createdAt: { $gte: startOfLastMonth, $lt: startOfMonth } }),
    Order.countDocuments({ status: 'paid', createdAt: { $gte: startOfLastMonth, $lt: startOfMonth } }),
    Order.aggregate([{ $match: { status: 'paid', createdAt: { $gte: startOfLastMonth, $lt: startOfMonth } } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
  ]);

  const revenue = revenueResult[0]?.total || 0;
  const revThisMonth = revenueThisMonth[0]?.total || 0;
  const revLastMonth = revenueLastMonth[0]?.total || 0;

  const userGrowth = newUsersLastMonth > 0 ? ((newUsersThisMonth - newUsersLastMonth) / newUsersLastMonth * 100).toFixed(1) : (newUsersThisMonth > 0 ? 100 : 0);
  const orderGrowth = newOrdersLastMonth > 0 ? ((newOrdersThisMonth - newOrdersLastMonth) / newOrdersLastMonth * 100).toFixed(1) : (newOrdersThisMonth > 0 ? 100 : 0);
  const revenueGrowth = revLastMonth > 0 ? ((revThisMonth - revLastMonth) / revLastMonth * 100).toFixed(1) : (revThisMonth > 0 ? 100 : 0);

  const conversionRate = usersCount > 0 ? ((paidOrdersCount / usersCount) * 100).toFixed(1) : 0;

  res.json({
    users: usersCount,
    products: productsCount,
    orders: ordersCount,
    contacts: contactsCount,
    revenue,
    paidOrders: paidOrdersCount,
    newUsersThisMonth,
    newOrdersThisMonth,
    revenueThisMonth: revThisMonth,
    userGrowth: parseFloat(userGrowth),
    orderGrowth: parseFloat(orderGrowth),
    revenueGrowth: parseFloat(revenueGrowth),
    conversionRate: parseFloat(conversionRate),
  });
};

export const getUsers = async (req, res) => {
  const users = await User.find().select('-password').sort('-createdAt').limit(100);
  res.json(users);
};

export const updateUserRole = async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  if (!['user', 'admin'].includes(role)) return res.status(400).json({ message: 'Invalid role' });
  const user = await User.findByIdAndUpdate(id, { role }, { new: true }).select('-password');
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

export const getProducts = async (req, res) => {
  const products = await Product.find().sort('-createdAt');
  res.json(products);
};

export const createProduct = async (req, res) => {
  const data = {
    ...req.body,
    description: req.body.description || req.body.shortDescription || 'No description yet',
  };
  const product = await Product.create(data);
  res.status(201).json(product);
};

export const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

export const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Deleted' });
};

export const getOrders = async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .populate('product', 'name')
    .sort('-createdAt')
    .limit(100);
  res.json(orders);
};

export const getContacts = async (req, res) => {
  const contacts = await Contact.find().sort('-createdAt').limit(100);
  res.json(contacts);
};

export const updateContactStatus = async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  res.json(contact);
};

export const getBlogPosts = async (req, res) => {
  const posts = await Blog.find().sort('-createdAt').limit(100);
  res.json(posts);
};

export const createBlogPost = async (req, res) => {
  const post = await Blog.create({ ...req.body, slug: req.body.slug || req.body.title?.toLowerCase().replace(/\s+/g, '-') });
  res.status(201).json(post);
};

export const updateBlogPost = async (req, res) => {
  const post = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
};

export const deleteBlogPost = async (req, res) => {
  const post = await Blog.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json({ message: 'Deleted' });
};
