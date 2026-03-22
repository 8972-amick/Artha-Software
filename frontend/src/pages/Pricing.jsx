import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const fallbackPlans = [
  { name: 'Starter', price: { monthly: 29, yearly: 24 }, desc: 'Perfect for individuals', features: ['Up to 5 projects', '10GB storage', 'Basic analytics'], cta: 'Start Free Trial', popular: false },
  { name: 'Pro', price: { monthly: 79, yearly: 65 }, desc: 'For growing teams', features: ['Unlimited projects', '100GB storage', 'Advanced analytics', 'Priority support'], cta: 'Start Free Trial', popular: true },
  { name: 'Enterprise', price: { monthly: 199, yearly: 165 }, desc: 'For large organizations', features: ['Everything in Pro', 'Unlimited storage', 'Dedicated support'], cta: 'Contact Sales', popular: false },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(true);
  const [plans, setPlans] = useState(fallbackPlans);
  const [productId, setProductId] = useState(null);
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/products').then(({ data }) => {
      if (data?.[0]) {
        setProductId(data[0]._id);
        const productPlans = data[0].plans;
        if (productPlans?.length) {
          setPlans(productPlans.map((p, i) => ({
            name: p.name,
            price: { monthly: p.price, yearly: Math.round(p.price * 0.8) },
            desc: p.features?.[0] || fallbackPlans[i]?.desc || '',
            features: p.features || fallbackPlans[i]?.features || [],
            cta: i === productPlans.length - 1 ? 'Contact Sales' : 'Start Free Trial',
            popular: p.popular ?? (i === 1),
          })));
        }
      }
    }).catch(() => {});
  }, []);

  const handleCheckout = async (planIndex) => {
    if (plans[planIndex].cta === 'Contact Sales') {
      window.location.href = '/contact';
      return;
    }
    if (!user) {
      window.location.href = '/register';
      return;
    }
    setLoading(true);
    try {
      const { data } = await api.post('/orders/create-checkout-session', {
        productId: productId || undefined,
        planIndex,
      });
      if (data?.url) window.location.href = data.url;
      else throw new Error('Checkout not configured');
    } catch (err) {
      window.location.href = '/contact?inquiry=enterprise';
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Simple, transparent pricing</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
            Choose the plan that fits your needs. Upgrade or downgrade anytime.
          </p>
          <div className="inline-flex items-center gap-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
            <span className={!yearly ? 'font-semibold' : 'text-slate-500'}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className={`relative w-14 h-8 rounded-lg transition-colors ${yearly ? 'bg-primary-500' : 'bg-slate-300 dark:bg-slate-600'}`}
            >
              <motion.span
                animate={{ x: yearly ? 28 : 4 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                className="absolute top-1 block w-6 h-6 rounded-full bg-white shadow"
              />
            </button>
            <span className={yearly ? 'font-semibold' : 'text-slate-500'}>Yearly</span>
            <span className="px-2 py-0.5 rounded text-sm font-medium bg-accent-mint/20 text-accent-mint">Save 20%</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border-2 p-8 ${
                plan.popular
                  ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-950/30'
                  : 'border-slate-200 dark:border-slate-800'
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary-500 text-white text-sm font-medium">
                  Most Popular
                </span>
              )}
              <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{plan.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">${yearly ? plan.price.yearly : plan.price.monthly}</span>
                <span className="text-slate-500">/month</span>
                {yearly && <span className="text-sm text-slate-500 ml-2">billed annually</span>}
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <Check className="text-accent-mint shrink-0" size={20} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <button
                onClick={() => handleCheckout(i)}
                disabled={loading}
                className={`w-full py-4 rounded-xl font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-primary-500 text-white hover:bg-primary-600'
                    : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:opacity-90'
                }`}
              >
                {loading ? 'Processing...' : plan.cta}
              </button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center text-slate-500 dark:text-slate-400"
        >
          All plans include 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </div>
  );
}
