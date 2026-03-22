import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Key, Package } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [licenses, setLicenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my-orders')
      .then(({ data }) => setLicenses(data.filter((o) => o.status === 'paid')))
      .catch(() => setLicenses([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
          <p className="text-slate-600 dark:text-slate-400">
            Manage your licenses and downloads.
          </p>
        </motion.div>

        {loading ? (
          <div className="text-center py-12">Loading...</div>
        ) : licenses.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 p-12 text-center"
          >
            <Package className="mx-auto text-slate-400 mb-4" size={48} />
            <h2 className="text-xl font-semibold mb-2">No licenses yet</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              Purchase a plan to get started and access your software downloads.
            </p>
            <a
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-500 text-white font-semibold hover:bg-primary-600 transition-colors"
            >
              View Pricing
            </a>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {licenses.map((lic, i) => (
              <motion.div
                key={lic._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">{lic.product?.name || 'Artha Pro'}</h3>
                    <p className="text-slate-600 dark:text-slate-400 text-sm">
                      Purchased {new Date(lic.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-3">
                    {lic.licenseKey && (
                      <div className="flex items-center gap-2">
                        <Key size={18} className="text-slate-500" />
                        <code className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-mono text-sm">
                          {lic.licenseKey}
                        </code>
                      </div>
                    )}
                    {lic.downloadUrl && (
                      <a
                        href={lic.downloadUrl}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500 text-white font-medium hover:bg-primary-600 transition-colors"
                      >
                        <Download size={18} />
                        Download
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
