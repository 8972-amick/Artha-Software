import { motion } from 'framer-motion';
import { Target, Heart, Zap, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const values = [
  { icon: Target, title: 'Customer First', desc: 'We build what you need. Every feature starts with user feedback.' },
  { icon: Zap, title: 'Move Fast', desc: 'Ship quickly, iterate often. We believe in continuous improvement.' },
  { icon: Heart, title: 'Care Deeply', desc: 'We treat your success as our success. Your goals are our goals.' },
  { icon: Users, title: 'Stay Human', desc: 'Real support from real people. No bots, no runaround.' },
];

export default function About() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">We're on a mission</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            To empower every team with software that just works. No complexity, no compromise.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-12 mb-24"
        >
          <div>
            <h2 className="text-2xl font-bold mb-6">Our story</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Artha was founded in 2020 by a team of engineers who were frustrated with bloated, overcomplicated tools. We wanted something simple, fast, and delightful to use.
            </p>
            <p className="text-slate-600 dark:text-slate-400">
              Today, we serve thousands of teams across 150+ countries. We're still a small team that believes in building products people love.
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-primary-100 to-accent-violet/20 dark:from-primary-950/50 dark:to-accent-violet/10 p-12 flex items-center justify-center">
            <div className="text-6xl font-bold text-gradient">50K+</div>
            <span className="ml-2 text-slate-600 dark:text-slate-400">users worldwide</span>
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-center mb-12"
        >
          Our values
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800"
            >
              <Icon className="text-primary-500 mb-4" size={32} />
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-24 text-center"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
          >
            Get in touch
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
