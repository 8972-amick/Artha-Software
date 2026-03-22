import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar } from 'lucide-react';
import api from '../services/api';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/blog/${slug}`)
      .then(({ data }) => setPost(data))
      .catch(() => setPost({ title: 'Post Not Found', content: 'This post could not be found.' }))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="py-20 text-center">Loading...</div>;

  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary-500 hover:underline mb-8"
          >
            <ArrowLeft size={20} />
            Back to Blog
          </Link>
          <h1 className="text-4xl font-bold mb-4">{post?.title}</h1>
          {post?.publishedAt && (
            <div className="flex items-center gap-2 text-slate-500 mb-8">
              <Calendar size={18} />
              {new Date(post.publishedAt).toLocaleDateString()}
            </div>
          )}
          <div
            className="prose prose-slate dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post?.content?.replace(/\n/g, '<br />') || '' }}
          />
          {!post?.content && (
            <p className="text-slate-600 dark:text-slate-400">{post?.content || 'Content coming soon.'}</p>
          )}
        </motion.div>
      </div>
    </div>
  );
}
