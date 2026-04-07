import React, { useEffect, useState, useCallback } from 'react';
import { toast } from 'react-toastify';
import API from '../api/axios';

const CATEGORIES = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Beauty', 'Toys'];
const EMPTY_PRODUCT = { name: '', description: '', price: '', category: 'Electronics', stock: '', image: '' };

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ icon, label, value, color }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ background: color }}>{icon}</div>
    <div className="stat-info">
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  </div>
);

// ─── Product Form Modal ───────────────────────────────────────────────────────
const ProductModal = ({ product, onClose, onSave }) => {
  const [form, setForm] = useState(product || EMPTY_PRODUCT);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (form._id) {
        await API.put(`/products/${form._id}`, form);
        toast.success('Product updated!');
      } else {
        await API.post('/products', form);
        toast.success('Product created!');
      }
      onSave();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">{form._id ? 'Edit Product' : 'Add New Product'}</h3>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          {[
            { label: 'Product Name', name: 'name', type: 'text', placeholder: 'e.g. Wireless Headphones' },
            { label: 'Image URL', name: 'image', type: 'text', placeholder: 'https://...' },
          ].map(({ label, name, type, placeholder }) => (
            <div className="form-group" key={name}>
              <label className="form-label">{label}</label>
              <input className="form-input" type={type} placeholder={placeholder} required={name === 'name'}
                value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} />
            </div>
          ))}
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea className="form-input" rows={3} placeholder="Product description..."
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required
              style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label className="form-label">Price ($)</label>
              <input className="form-input" type="number" min="0" step="0.01" placeholder="0.00"
                value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input className="form-input" type="number" min="0" placeholder="0"
                value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <button className="btn btn-primary btn-full" type="submit" disabled={saving}>
            {saving ? 'Saving...' : form._id ? 'Update Product' : 'Add Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

// ─── Main Admin Dashboard ─────────────────────────────────────────────────────
const AdminDashboard = () => {
  const [tab, setTab] = useState('overview');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Fetch data based on active tab
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      if (tab === 'overview' || tab === 'products') {
        const { data } = await API.get('/products');
        setProducts(data);
      }
      if (tab === 'overview' || tab === 'orders') {
        const { data } = await API.get('/orders');
        setOrders(data);
      }
      if (tab === 'overview' || tab === 'users') {
        const { data } = await API.get('/users');
        setUsers(data);
      }
    } catch { /* handled silently */ }
    finally { setLoading(false); }
  }, [tab]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      toast.success('Product deleted');
      fetchData();
    } catch { toast.error('Delete failed'); }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await API.delete(`/users/${id}`);
      toast.success('User deleted');
      fetchData();
    } catch { toast.error('Delete failed'); }
  };

  const handleStatusChange = async (orderId, status) => {
    try {
      await API.put(`/orders/${orderId}/status`, { status });
      toast.success('Order status updated');
      fetchData();
    } catch { toast.error('Update failed'); }
  };

  const openAdd = () => { setEditProduct(null); setShowModal(true); };
  const openEdit = (p) => { setEditProduct(p); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditProduct(null); };
  const onSave = () => { closeModal(); fetchData(); };

  const TABS = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'products', label: '📦 Products' },
    { id: 'orders', label: '🧾 Orders' },
    { id: 'users', label: '👥 Users' },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-title">Admin Panel</div>
        {TABS.map((t) => (
          <button key={t.id} className={`sidebar-link ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <main className="admin-content">
        {loading && <div className="spinner-wrap"><div className="spinner" /></div>}

        {/* ── Overview ── */}
        {!loading && tab === 'overview' && (
          <>
            <div className="page-header">
              <h1 className="page-title">Dashboard Overview</h1>
            </div>
            <div className="stats-grid">
              <StatCard icon="📦" label="Total Products" value={products.length} color="rgba(108,99,255,0.1)" />
              <StatCard icon="🧾" label="Total Orders" value={orders.length} color="rgba(255,101,132,0.1)" />
              <StatCard icon="👥" label="Total Users" value={users.length} color="rgba(67,233,123,0.1)" />
              <StatCard icon="💰" label="Revenue" value={`$${orders.reduce((s, o) => s + o.totalPrice, 0).toFixed(2)}`} color="rgba(255,193,7,0.1)" />
            </div>
            {/* Recent Orders */}
            <h3 style={{ fontWeight: 700, marginBottom: '16px' }}>Recent Orders</h3>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {orders.slice(0, 5).map((o) => (
                    <tr key={o._id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>#{o._id.slice(-8).toUpperCase()}</td>
                      <td>{o.user?.name || 'N/A'}</td>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>${o.totalPrice.toFixed(2)}</td>
                      <td><span className={`badge badge-${o.status}`}>{o.status}</span></td>
                      <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Products ── */}
        {!loading && tab === 'products' && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h1 className="page-title">Products</h1>
              <button className="btn btn-primary" onClick={openAdd}>+ Add Product</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p._id}>
                      <td>
                        {p.image
                          ? <img src={p.image} alt={p.name} style={{ width: 48, height: 48, borderRadius: 8, objectFit: 'cover' }} />
                          : <div style={{ width: 48, height: 48, borderRadius: 8, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>📦</div>
                        }
                      </td>
                      <td style={{ fontWeight: 600 }}>{p.name}</td>
                      <td><span className="badge badge-processing">{p.category}</span></td>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>${p.price.toFixed(2)}</td>
                      <td>{p.stock}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button className="btn btn-secondary btn-sm" onClick={() => openEdit(p)}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => handleDeleteProduct(p._id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Orders ── */}
        {!loading && tab === 'orders' && (
          <>
            <div className="page-header"><h1 className="page-title">All Orders</h1></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '0.8rem' }}>#{o._id.slice(-8).toUpperCase()}</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{o.user?.name || 'N/A'}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{o.user?.email}</div>
                      </td>
                      <td>{o.items.length} item(s)</td>
                      <td style={{ fontWeight: 700, color: 'var(--primary)' }}>${o.totalPrice.toFixed(2)}</td>
                      <td>
                        {/* Inline status update dropdown */}
                        <select
                          className="filter-select"
                          style={{ padding: '4px 8px', fontSize: '0.8rem' }}
                          value={o.status}
                          onChange={(e) => handleStatusChange(o._id, e.target.value)}
                        >
                          {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map((s) => (
                            <option key={s}>{s}</option>
                          ))}
                        </select>
                      </td>
                      <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── Users ── */}
        {!loading && tab === 'users' && (
          <>
            <div className="page-header"><h1 className="page-title">All Users</h1></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Actions</th></tr></thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700 }}>
                            {u.name[0].toUpperCase()}
                          </div>
                          <span style={{ fontWeight: 600 }}>{u.name}</span>
                        </div>
                      </td>
                      <td>{u.email}</td>
                      <td><span className={`badge badge-${u.role}`}>{u.role}</span></td>
                      <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td>
                        <button className="btn btn-danger btn-sm" onClick={() => handleDeleteUser(u._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      {/* Product Add/Edit Modal */}
      {showModal && (
        <ProductModal product={editProduct} onClose={closeModal} onSave={onSave} />
      )}
    </div>
  );
};

export default AdminDashboard;
