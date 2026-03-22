import Blog from '../models/Blog.model.js';

export const getPosts = async (req, res) => {
  const posts = await Blog.find({ published: true }).sort('-publishedAt').limit(50);
  res.json(posts);
};

export const getPostBySlug = async (req, res) => {
  const post = await Blog.findOne({ slug: req.params.slug, published: true });
  if (!post) return res.status(404).json({ message: 'Post not found' });
  res.json(post);
};
