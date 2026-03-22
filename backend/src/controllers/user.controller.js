import User from '../models/User.model.js';
import Order from '../models/Order.model.js';

export const getProfile = async (req, res) => {
  res.json(req.user);
};

export const updateProfile = async (req, res) => {
  const { name, email } = req.body;
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { ...(name && { name }), ...(email && { email }) },
    { new: true }
  ).select('-password');
  res.json(user);
};

export const getLicenses = async (req, res) => {
  const orders = await Order.find({ user: req.user._id, status: 'paid' })
    .populate('product', 'name version downloadUrl')
    .sort('-createdAt');
  res.json(orders);
};
