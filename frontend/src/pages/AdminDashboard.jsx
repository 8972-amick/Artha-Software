import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  MessageSquare,
  FileText,
  DollarSign,
  Shield,
  Edit2,
  Trash2,
  Plus,
  Mail,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  Target,
  BarChart3,
} from 'lucide-react';
import api from '../services/api';

const tabs = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'users', label: 'Users', icon: Users },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'orders', label: 'Orders', icon: ShoppingCart },
  { id: 'contacts', label: 'Contacts', icon: MessageSquare },
  { id: 'blog', label: 'Blog Posts', icon: FileText },
];

const defaultStats = {
  users: 0,
  products: 0,
  orders: 0,
  contacts: 0,
  revenue: 0,
  paidOrders: 0,
  newUsersThisMonth: 0,
  newOrdersThisMonth: 0,
  revenueThisMonth: 0,
  userGrowth: 0,
  orderGrowth: 0,
  revenueGrowth: 0,
  conversionRate: 0,
};

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(defaultStats);
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showPostForm, setShowPostForm] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsRes, usersRes, productsRes, ordersRes, contactsRes, blogRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
        api.get('/admin/products'),
        api.get('/admin/orders'),
        api.get('/admin/contacts'),
        api.get('/admin/blog'),
      ]);
      setStats({ ...defaultStats, ...statsRes.data });
      setUsers(usersRes.data || []);
      setProducts(productsRes.data || []);
      setOrders(ordersRes.data || []);
      setContacts(contactsRes.data || []);
      setPosts(blogRes.data || []);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to load data. Check that you are logged in as admin.');
      setStats(defaultStats);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateUserRole = async (userId, role) => {
    try {
      await api.put(`/admin/users/${userId}/role`, { role });
      setUsers(users.map((u) => (u._id === userId ? { ...u, role } : u)));
    } catch (err) {
      console.error(err);
    }
  };

  const updateContactStatus = async (contactId, status) => {
    try {
      await api.put(`/admin/contacts/${contactId}/status`, { status });
      setContacts(contacts.map((c) => (c._id === contactId ? { ...c, status } : c)));
    } catch (err) {
      console.error(err);
    }
  };

  const saveProduct = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      name: form.name.value,
      slug: form.slug.value || form.name.value.toLowerCase().replace(/\s+/g, '-'),
      description: form.description.value,
      shortDescription: form.shortDescription.value,
      price: Number(form.price.value),
      version: form.version.value,
      active: form.active.checked,
    };
    try {
      if (editingProduct) {
        await api.put(`/admin/products/${editingProduct._id}`, data);
      } else {
        await api.post('/admin/products', data);
      }
      setEditingProduct(null);
      setShowProductForm(false);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await api.delete(`/admin/products/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const savePost = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = {
      title: form.title.value,
      slug: form.slug.value || form.title.value.toLowerCase().replace(/\s+/g, '-'),
      excerpt: form.excerpt.value,
      content: form.content.value,
      published: form.published.checked,
    };
    try {
      if (editingPost) {
        await api.put(`/admin/blog/${editingPost._id}`, data);
      } else {
        await api.post('/admin/blog', data);
      }
      setEditingPost(null);
      setShowPostForm(false);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const deletePost = async (id) => {
    if (!confirm('Delete this post?')) return;
    try {
      await api.delete(`/admin/blog/${id}`);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const GrowthBadge = ({ value }) => {
    if (value === 0) return <span className="text-slate-500 text-xs">—</span>;
    const isUp = value > 0;
    return (
      <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${isUp ? 'text-accent-mint' : 'text-accent-coral'}`}>
        {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {Math.abs(value)}%
      </span>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Shield className="text-primary-500" size={24} />
            <span className="font-bold text-lg">Admin</span>
          </div>
          <Link to="/" className="mt-4 block text-sm text-slate-500 hover:text-primary-500 transition-colors">
            ← Back to site
          </Link>
        </div>
        <nav className="p-4 space-y-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                activeTab === id ? 'bg-primary-500 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-accent-coral/10 border border-accent-coral/30 flex items-center gap-3">
            <AlertCircle className="text-accent-coral shrink-0" size={24} />
            <div className="flex-1">
              <p className="font-medium text-accent-coral">{error}</p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Ensure backend is running and you are logged in as admin (admin@artha.com).</p>
            </div>
            <button onClick={fetchData} className="px-4 py-2 rounded-lg bg-accent-coral/20 text-accent-coral hover:bg-accent-coral/30 font-medium">
              Retry
            </button>
          </div>
        )}

        <motion.div key={activeTab} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="max-w-6xl">
          {/* CEO Overview */}
          {activeTab === 'overview' && (
            <>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Executive Dashboard</h1>
                <button onClick={fetchData} className="text-sm text-primary-500 hover:underline" disabled={loading}>
                  {loading ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                <StatCard icon={DollarSign} label="Total Revenue" value={`$${stats.revenue?.toFixed(0) || 0}`} sub={stats.revenueThisMonth > 0 ? `$${stats.revenueThisMonth.toFixed(0)} this month` : null} growth={<GrowthBadge value={stats.revenueGrowth} />} />
                <StatCard icon={Users} label="Total Users" value={stats.users} sub={stats.newUsersThisMonth > 0 ? `+${stats.newUsersThisMonth} this month` : null} growth={<GrowthBadge value={stats.userGrowth} />} />
                <StatCard icon={ShoppingCart} label="Paid Orders" value={stats.paidOrders} sub={stats.newOrdersThisMonth > 0 ? `+${stats.newOrdersThisMonth} this month` : null} growth={<GrowthBadge value={stats.orderGrowth} />} />
                <StatCard icon={Target} label="Conversion Rate" value={`${stats.conversionRate}%`} sub="Signups → Paid" />
              </div>

              {/* Progress & funnel */}
              <div className="grid lg:grid-cols-2 gap-6 mb-10">
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <h2 className="font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 size={20} />
                    Business Health
                  </h2>
                  <div className="space-y-6">
                    <ProgressBar label="Revenue goal progress" value={Math.min(100, (stats.revenue / 10000) * 100)} target="$10K" current={`$${stats.revenue}`} />
                    <ProgressBar label="User base" value={Math.min(100, stats.users)} target="100 users" current={stats.users} />
                    <ProgressBar label="Product catalog" value={Math.min(100, stats.products * 20)} target="5 products" current={stats.products} />
                  </div>
                </div>
                <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                  <h2 className="font-semibold mb-4">Conversion Funnel</h2>
                  <div className="space-y-4">
                    <FunnelStep label="Total Users" value={stats.users} />
                    <FunnelStep label="Paid Customers" value={stats.paidOrders} />
                    <FunnelStep label="Conversion" value={`${stats.conversionRate}%`} highlight />
                  </div>
                </div>
              </div>

              {/* Quick stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
                <QuickStat icon={Package} label="Products" value={stats.products} />
                <QuickStat icon={MessageSquare} label="Unread Contacts" value={contacts.filter((c) => c.status === 'new').length} />
                <QuickStat icon={FileText} label="Blog Posts" value={posts.length} />
                <QuickStat icon={ShoppingCart} label="All Orders" value={stats.orders} />
              </div>

              {/* Recent Orders */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
                <h2 className="font-semibold mb-4">Recent Orders</h2>
                {orders.length === 0 ? (
                  <EmptyState message="No orders yet. Revenue will appear here once customers purchase." />
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-left text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                          <th className="pb-3">Customer</th>
                          <th className="pb-3">Product</th>
                          <th className="pb-3">Amount</th>
                          <th className="pb-3">Status</th>
                          <th className="pb-3">Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 8).map((o) => (
                          <tr key={o._id} className="border-b border-slate-100 dark:border-slate-800">
                            <td className="py-3">
                              <div>{o.user?.name || '-'}</div>
                              <div className="text-slate-500 text-xs">{o.user?.email}</div>
                            </td>
                            <td className="py-3">{o.product?.name || '-'}</td>
                            <td className="py-3 font-medium">${o.amount}</td>
                            <td className="py-3">
                              <span className={`px-2 py-1 rounded text-xs ${o.status === 'paid' ? 'bg-accent-mint/20 text-accent-mint' : 'bg-slate-100 dark:bg-slate-800'}`}>{o.status}</span>
                            </td>
                            <td className="py-3 text-slate-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'users' && (
            <>
              <h1 className="text-2xl font-bold mb-8">Users</h1>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                {users.length === 0 ? (
                  <EmptyState message="No users yet. Users will appear after signup." />
                ) : (
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                      <tr>
                        <th className="text-left p-4">Name</th>
                        <th className="text-left p-4">Email</th>
                        <th className="text-left p-4">Role</th>
                        <th className="text-left p-4">Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u._id} className="border-t border-slate-200 dark:border-slate-800">
                          <td className="p-4">{u.name}</td>
                          <td className="p-4">{u.email}</td>
                          <td className="p-4">
                            <select
                              value={u.role}
                              onChange={(e) => updateUserRole(u._id, e.target.value)}
                              className="px-3 py-1 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                            >
                              <option value="user">user</option>
                              <option value="admin">admin</option>
                            </select>
                          </td>
                          <td className="p-4 text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {activeTab === 'products' && (
            <>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Products</h1>
                <button
                  onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600"
                >
                  <Plus size={18} />
                  Add Product
                </button>
              </div>
              {showProductForm && (
                <form onSubmit={saveProduct} className="mb-8 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <h3 className="font-semibold">{editingProduct ? 'Edit' : 'New'} Product</h3>
                  <input name="name" defaultValue={editingProduct?.name} placeholder="Name" required className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <input name="slug" defaultValue={editingProduct?.slug} placeholder="Slug" className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <input name="shortDescription" defaultValue={editingProduct?.shortDescription} placeholder="Short description" className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <textarea name="description" defaultValue={editingProduct?.description} placeholder="Description" rows={2} className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <input name="price" type="number" defaultValue={editingProduct?.price} placeholder="Price" required className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <input name="version" defaultValue={editingProduct?.version} placeholder="Version" className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <label className="flex items-center gap-2">
                    <input name="active" type="checkbox" defaultChecked={editingProduct?.active !== false} />
                    Active
                  </label>
                  <div className="flex gap-2">
                    <button type="submit" className="px-4 py-2 rounded bg-primary-500 text-white">Save</button>
                    <button type="button" onClick={() => setShowProductForm(false)} className="px-4 py-2 rounded border">Cancel</button>
                  </div>
                </form>
              )}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                {products.length === 0 ? (
                  <EmptyState message="No products. Add your first product to start selling." />
                ) : (
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                      <tr>
                        <th className="text-left p-4">Name</th>
                        <th className="text-left p-4">Price</th>
                        <th className="text-left p-4">Version</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((p) => (
                        <tr key={p._id} className="border-t border-slate-200 dark:border-slate-800">
                          <td className="p-4">{p.name}</td>
                          <td className="p-4">${p.price}</td>
                          <td className="p-4">{p.version || '-'}</td>
                          <td className="p-4">{p.active ? 'Active' : 'Inactive'}</td>
                          <td className="p-4 flex gap-2">
                            <button onClick={() => { setEditingProduct(p); setShowProductForm(true); }} className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><Edit2 size={16} /></button>
                            <button onClick={() => deleteProduct(p._id)} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500"><Trash2 size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <>
              <h1 className="text-2xl font-bold mb-8">Orders</h1>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto">
                {orders.length === 0 ? (
                  <EmptyState message="No orders yet." />
                ) : (
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                      <tr>
                        <th className="text-left p-4">Customer</th>
                        <th className="text-left p-4">Product</th>
                        <th className="text-left p-4">Amount</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((o) => (
                        <tr key={o._id} className="border-t border-slate-200 dark:border-slate-800">
                          <td className="p-4">
                            <div>{o.user?.name}</div>
                            <div className="text-slate-500 text-xs">{o.user?.email}</div>
                          </td>
                          <td className="p-4">{o.product?.name}</td>
                          <td className="p-4">${o.amount}</td>
                          <td className="p-4">
                            <span className={`px-2 py-1 rounded text-xs ${o.status === 'paid' ? 'bg-accent-mint/20 text-accent-mint' : 'bg-slate-100 dark:bg-slate-800'}`}>{o.status}</span>
                          </td>
                          <td className="p-4 text-slate-500">{new Date(o.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}

          {activeTab === 'contacts' && (
            <>
              <h1 className="text-2xl font-bold mb-8">Contact Messages</h1>
              {contacts.length === 0 ? (
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-12">
                  <EmptyState message="No contact messages yet." />
                </div>
              ) : (
                <div className="space-y-4">
                  {contacts.map((c) => (
                    <div key={c._id} className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="font-semibold">{c.name}</div>
                          <a href={`mailto:${c.email}`} className="flex items-center gap-1 text-sm text-primary-500">
                            <Mail size={14} />
                            {c.email}
                          </a>
                        </div>
                        <select value={c.status} onChange={(e) => updateContactStatus(c._id, e.target.value)} className="px-3 py-1 rounded border text-sm">
                          <option value="new">new</option>
                          <option value="read">read</option>
                          <option value="replied">replied</option>
                        </select>
                      </div>
                      {c.subject && <div className="text-sm text-slate-500 mb-2">Subject: {c.subject}</div>}
                      <p className="text-slate-700 dark:text-slate-300">{c.message}</p>
                      <div className="mt-4 text-xs text-slate-500">{new Date(c.createdAt).toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'blog' && (
            <>
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold">Blog Posts</h1>
                <button onClick={() => { setEditingPost(null); setShowPostForm(true); }} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600">
                  <Plus size={18} />
                  Add Post
                </button>
              </div>
              {showPostForm && (
                <form onSubmit={savePost} className="mb-8 p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4">
                  <h3 className="font-semibold">{editingPost ? 'Edit' : 'New'} Post</h3>
                  <input name="title" defaultValue={editingPost?.title} placeholder="Title" required className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <input name="slug" defaultValue={editingPost?.slug} placeholder="Slug" className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <input name="excerpt" defaultValue={editingPost?.excerpt} placeholder="Excerpt" className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <textarea name="content" defaultValue={editingPost?.content} placeholder="Content" rows={6} className="w-full px-4 py-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900" />
                  <label className="flex items-center gap-2">
                    <input name="published" type="checkbox" defaultChecked={editingPost?.published} />
                    Published
                  </label>
                  <div className="flex gap-2">
                    <button type="submit" className="px-4 py-2 rounded bg-primary-500 text-white">Save</button>
                    <button type="button" onClick={() => setShowPostForm(false)} className="px-4 py-2 rounded border">Cancel</button>
                  </div>
                </form>
              )}
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
                {posts.length === 0 ? (
                  <EmptyState message="No blog posts. Create content to attract customers." />
                ) : (
                  <table className="w-full text-sm">
                    <thead className="bg-slate-50 dark:bg-slate-800/50">
                      <tr>
                        <th className="text-left p-4">Title</th>
                        <th className="text-left p-4">Slug</th>
                        <th className="text-left p-4">Status</th>
                        <th className="text-left p-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {posts.map((p) => (
                        <tr key={p._id} className="border-t border-slate-200 dark:border-slate-800">
                          <td className="p-4">{p.title}</td>
                          <td className="p-4 text-slate-500">{p.slug}</td>
                          <td className="p-4">{p.published ? 'Published' : 'Draft'}</td>
                          <td className="p-4 flex gap-2">
                            <button onClick={() => { setEditingPost(p); setShowPostForm(true); }} className="p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800"><Edit2 size={16} /></button>
                            <button onClick={() => deletePost(p._id)} className="p-2 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500"><Trash2 size={16} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, growth }) {
  return (
    <div className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
      <div className="flex justify-between items-start">
        <Icon className="text-primary-500 shrink-0" size={24} />
        {growth}
      </div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      <div className="text-sm text-slate-500">{label}</div>
      {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
    </div>
  );
}

function ProgressBar({ label, value, target, current }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-1">
        <span>{label}</span>
        <span className="text-slate-500">{current} / {target}</span>
      </div>
      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8 }}
          className="h-full rounded-full bg-primary-500"
        />
      </div>
    </div>
  );
}

function FunnelStep({ label, value, highlight }) {
  return (
    <div className={`flex justify-between items-center py-2 ${highlight ? 'font-semibold text-primary-500' : ''}`}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

function QuickStat({ icon: Icon, label, value }) {
  return (
    <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center gap-3">
      <Icon className="text-primary-500" size={20} />
      <div>
        <div className="font-semibold">{value}</div>
        <div className="text-xs text-slate-500">{label}</div>
      </div>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="py-12 text-center text-slate-500 dark:text-slate-400">
      <p>{message}</p>
    </div>
  );
}
