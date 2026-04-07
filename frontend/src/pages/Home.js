import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch latest 4 products for the featured section
    API.get('/products').then((res) => {
      setFeatured(res.data.slice(0, 4));
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ── Hero Section ── */}
      <section className="hero">
        <h1>Discover Amazing Products</h1>
        <p>Shop the latest trends with unbeatable prices and fast delivery.</p>
        <div className="hero-btns">
          <button className="btn btn-white" onClick={() => navigate('/products')}>
            Shop Now →
          </button>
          <button className="btn btn-outline-white" onClick={() => navigate('/register')}>
            Join Free
          </button>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <div className="page">
        <div className="page-header">
          <h2 className="page-title">Featured Products</h2>
          <p className="page-subtitle">Handpicked just for you</p>
        </div>

        {loading ? (
          <div className="spinner-wrap"><div className="spinner" /></div>
        ) : featured.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <h3>No products yet</h3>
            <p>Check back soon for amazing deals!</p>
          </div>
        ) : (
          <div className="products-grid">
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}

        {featured.length > 0 && (
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <button className="btn btn-primary" onClick={() => navigate('/products')}>
              View All Products →
            </button>
          </div>
        )}
      </div>

      {/* ── Features Banner ── */}
      <div style={{ background: 'var(--surface)', padding: '60px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          {[
            { icon: '🚚', title: 'Free Shipping', desc: 'On orders over $50' },
            { icon: '🔒', title: 'Secure Payment', desc: 'SSL encrypted checkout' },
            { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
            { icon: '💬', title: '24/7 Support', desc: 'Always here to help' },
          ].map((f) => (
            <div key={f.title}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{f.icon}</div>
              <h4 style={{ fontWeight: 700, marginBottom: '4px' }}>{f.title}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
