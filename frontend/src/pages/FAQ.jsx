import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'How does the free trial work?',
    a: 'You get full access to all Pro features for 14 days. No credit card required. You can cancel anytime during the trial.',
  },
  {
    q: 'Can I change plans later?',
    a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate any differences.',
  },
  {
    q: 'Is my data secure?',
    a: 'Absolutely. We use bank-grade encryption (AES-256), are SOC 2 Type II certified, and GDPR compliant. Your data is never sold.',
  },
  {
    q: 'Do you offer refunds?',
    a: 'We offer a 30-day money-back guarantee. If you\'re not satisfied, contact us for a full refund—no questions asked.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major credit cards, PayPal, and for Enterprise plans, we can accommodate invoicing and wire transfers.',
  },
  {
    q: 'Do you have an API?',
    a: 'Yes! Our REST API is available on Pro and Enterprise plans. We also provide SDKs for popular languages and comprehensive documentation.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Frequently asked questions</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Everything you need to know. Can&apos;t find the answer?{' '}
            <Link to="/contact" className="text-primary-500 hover:underline">Contact us</Link>.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map(({ q, a }, i) => (
            <motion.div
              key={q}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left font-medium hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
              >
                {q}
                <ChevronDown
                  className={`shrink-0 transition-transform ${open === i ? 'rotate-180' : ''}`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-4 text-slate-600 dark:text-slate-400">{a}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
