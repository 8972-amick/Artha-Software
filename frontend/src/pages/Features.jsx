import { motion } from 'framer-motion';
import {
  Zap,
  Shield,
  Layers,
  BarChart3,
  Globe,
  Lock,
  Smartphone,
  Cloud,
  Code2,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  {
    icon: Zap,
    title: 'Lightning Performance',
    desc: 'Built with speed in mind. Sub-100ms response times and optimized for scale.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    desc: 'SOC 2 Type II, GDPR compliant. Your data is encrypted at rest and in transit.',
  },
  {
    icon: Layers,
    title: 'Deep Integrations',
    desc: 'Connect with Slack, Notion, GitHub, and 100+ tools via API and webhooks.',
  },
  {
    icon: BarChart3,
    title: 'Advanced Analytics',
    desc: 'Real-time dashboards, custom reports, and AI-powered insights.',
  },
  {
    icon: Globe,
    title: 'Global CDN',
    desc: 'Deployed across 6 continents. Low latency no matter where your users are.',
  },
  {
    icon: Lock,
    title: 'Role-Based Access',
    desc: 'Granular permissions. Control who sees what with custom roles.',
  },
  {
    icon: Smartphone,
    title: 'Mobile First',
    desc: 'Native iOS and Android apps. Work from anywhere, anytime.',
  },
  {
    icon: Cloud,
    title: 'Cloud Native',
    desc: 'Runs on AWS, GCP, or Azure. Your infrastructure, your control.',
  },
  {
    icon: Code2,
    title: 'Developer Friendly',
    desc: 'REST API, SDKs, and comprehensive documentation. Integrate in minutes.',
  },
];

export default function Features() {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-2xl mx-auto mb-20"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Everything you need</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Powerful features designed to help you work smarter, not harder.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 9) * 0.05 }}
              className="group p-8 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-primary-500/50 dark:hover:border-primary-500/30 hover:shadow-xl hover:shadow-primary-500/5 transition-all"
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
          className="mt-20 text-center"
        >
          <Link
            to="/pricing"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
          >
            See pricing plans
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
