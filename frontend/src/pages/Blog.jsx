import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import api from '../services/api';

const placeholderPosts = [
  { _id: '1', title: 'Getting Started with Artha', slug: 'getting-started', excerpt: 'Learn how to set up your workspace and get the most out of Artha.', publishedAt: new Date().toISOString() },
  { _id: '2', title: '10 Tips for Maximum Productivity', slug: 'productivity-tips', excerpt: 'Proven strategies to boost your team\'s output.', publishedAt: new Date(Date.now() - 86400000).toISOString() },
  { _id: '3', title: 'Why Teams Choose Artha', slug: 'why-choose-artha', excerpt: 'Discover what makes Artha different from the rest.', publishedAt: new Date(Date.now() - 172800000).toISOString() },
];

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get('/blog').then(({ data }) => setPosts(data.length ? data : placeholderPosts)).catch(() => setPosts(placeholderPosts));
  }, []);

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Blog</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Tips, guides, and updates from the Artha team.
          </p>
        </motion.div>

        <div className="space-y-12">
          {posts.map((post, i) => (
            <motion.article
              key={post._id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link to={`/blog/${post.slug}`} className="group block">
                <h2 className="text-2xl font-bold group-hover:text-primary-500 transition-colors mb-2">
                  {post.title}
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar size={16} />
                  {new Date(post.publishedAt).toLocaleDateString()}
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
