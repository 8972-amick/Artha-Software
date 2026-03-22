import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap,
  Shield,
  Layers,
  ArrowRight,
  Check,
  Play,
  Star,
  TrendingUp,
} from 'lucide-react';

const fadeUp = { initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.1 } } };

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    desc: 'Optimized performance that scales with your team. Zero lag, maximum productivity.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    desc: 'Bank-grade encryption, SOC 2 compliance, and 99.99% uptime guaranteed.',
  },
  {
    icon: Layers,
    title: 'Seamless Integration',
    desc: 'Connect with 100+ tools. APIs, webhooks, and native integrations out of the box.',
  },
];

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime' },
  { value: '150+', label: 'Countries' },
  { value: '4.9', label: 'User Rating' },
];

const testimonials = [
  {
    quote: 'Artha transformed how we work. The ROI was visible within the first week.',
    author: 'Sarah Chen',
    role: 'CTO, TechFlow',
    avatar: 'SC',
  },
  {
    quote: 'Best software investment we\'ve ever made. Simple, powerful, and reliable.',
    author: 'Marcus Johnson',
    role: 'CEO, InnovateCo',
    avatar: 'MJ',
  },
  {
    quote: 'The support team is incredible. They helped us migrate 10,000 users seamlessly.',
    author: 'Elena Rodriguez',
    role: 'VP Ops, ScaleUp',
    avatar: 'ER',
  },
];

export default function Landing() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-accent-violet/10 dark:from-slate-950 dark:via-slate-900 dark:to-primary-950/30" />
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute -top-40 -right-40 w-96 h-96 bg-primary-400/30 dark:bg-primary-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-violet/30 dark:bg-accent-violet/20 rounded-full blur-3xl"
          />
        </div>

        <motion.div
          initial="initial"
          animate="animate"
          variants={stagger}
          className="relative max-w-5xl mx-auto text-center"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 bg-accent-mint rounded-full animate-pulse" />
            Now with AI-powered automation
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight"
          >
            <span className="text-slate-900 dark:text-white">Software that </span>
            <span className="text-gradient">works as hard</span>
            <br />
            <span className="text-slate-900 dark:text-white">as you do.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto"
          >
            Streamline workflows, automate repetitive tasks, and scale your business with the most powerful toolkit for modern teams.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-primary-500 text-white font-semibold text-lg hover:bg-primary-600 transition-all hover:shadow-lg hover:shadow-primary-500/30"
            >
              Start Free Trial
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass font-semibold text-lg hover:bg-white/20 dark:hover:bg-white/10 transition-colors"
            >
              <Play size={20} fill="currentColor" />
              View Pricing
            </Link>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-16 flex items-center justify-center gap-8 text-slate-500 dark:text-slate-400"
          >
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="fill-accent-gold text-accent-gold" size={24} />
            ))}
            <span className="font-medium text-slate-700 dark:text-slate-300">4.9 from 2,000+ reviews</span>
          </motion.div>
        </motion.div>
      </section>

      {/* Stats */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20 border-y border-slate-200 dark:border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gradient">{value}</div>
                <div className="mt-1 text-slate-600 dark:text-slate-400">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold">Built for the way you work</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              Everything you need to succeed, in one powerful platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-2xl glass hover:bg-white/20 dark:hover:bg-white/10 transition-all"
              >
                <div className="w-14 h-14 rounded-xl bg-primary-500/10 dark:bg-primary-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="text-primary-500" size={28} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Link
              to="/features"
              className="inline-flex items-center gap-2 text-primary-500 font-semibold hover:gap-3 transition-all"
            >
              Explore all features
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-24 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold">Loved by teams worldwide</h2>
            <p className="mt-4 text-slate-600 dark:text-slate-400">
              See what our customers have to say about Artha.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map(({ quote, author, role, avatar }, i) => (
              <motion.div
                key={author}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="fill-accent-gold text-accent-gold" size={18} />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-6">&ldquo;{quote}&rdquo;</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-accent-violet flex items-center justify-center text-white font-bold">
                    {avatar}
                  </div>
                  <div>
                    <div className="font-semibold">{author}</div>
                    <div className="text-sm text-slate-500 dark:text-slate-400">{role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center p-12 md:p-16 rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-accent-violet text-white glow"
        >
          <div className="flex items-center justify-center gap-2 mb-6">
            <TrendingUp size={32} />
            <span className="text-xl font-semibold">Ready to accelerate?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Start your free 14-day trial today
          </h2>
          <p className="text-primary-100 mb-8 max-w-xl mx-auto">
            No credit card required. Full access to all features. Cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/register"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-600 font-semibold hover:bg-primary-50 transition-colors"
            >
              Get Started Free
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-white/50 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Talk to Sales
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-primary-100">
            <span className="flex items-center gap-2">
              <Check size={18} /> 14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <Check size={18} /> No credit card
            </span>
            <span className="flex items-center gap-2">
              <Check size={18} /> Cancel anytime
            </span>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
