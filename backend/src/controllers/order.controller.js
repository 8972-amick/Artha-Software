import Stripe from 'stripe';
import Order from '../models/Order.model.js';
import Product from '../models/Product.model.js';
import crypto from 'crypto';

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

const generateLicenseKey = () =>
  crypto.randomBytes(16).toString('hex').toUpperCase().match(/.{1,4}/g).join('-');

export const createCheckoutSession = async (req, res) => {
  const { productId, planIndex } = req.body;
  if (!stripe) return res.status(503).json({ message: 'Payments not configured' });

  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  const price = planIndex >= 0 && product.plans?.[planIndex]
    ? product.plans[planIndex].price
    : product.price;
  const stripePriceId = planIndex >= 0 && product.plans?.[planIndex]
    ? product.plans[planIndex].stripePriceId
    : product.stripePriceId;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    line_items: [{
      price_data: {
        currency: 'usd',
        product_data: { name: product.name, description: product.shortDescription },
        unit_amount: Math.round(price * 100),
      },
      quantity: 1,
    }],
    mode: 'payment',
    success_url: `${process.env.CLIENT_URL}/dashboard?success=true`,
    cancel_url: `${process.env.CLIENT_URL}/pricing?canceled=true`,
    metadata: { userId: req.user._id.toString(), productId, planIndex: String(planIndex ?? -1) },
  });

  res.json({ url: session.url });
};

export const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('product', 'name version').sort('-createdAt');
  res.json(orders);
};

// Webhook handler for Stripe (called by Stripe)
export const webhook = async (req, res) => {
  if (!stripe) return res.status(503).send('Payments not configured');
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const { userId, productId } = session.metadata;
    const product = await Product.findById(productId);
    if (product && userId) {
      await Order.create({
        user: userId,
        product: productId,
        amount: session.amount_total / 100,
        status: 'paid',
        stripeSessionId: session.id,
        licenseKey: generateLicenseKey(),
        downloadUrl: product.downloadUrl,
      });
    }
  }
  res.json({ received: true });
};
