import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useCart, useAuth } from '../context/AppContext';
import API from '../api/axios';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, clearCart, totalPrice } = useCart();
  useAuth(); // keep context subscription
  const navigate = useNavigate();
  const [showCheckout, setShowCheckout] = useState(false);
  const [address, setAddress] = useState({ address: '', city: '', postalCode: '' });
  const [placing, setPlacing] = useState(false);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    try {
      // Build order payload matching the Order model
      const items = cartItems.map((i) => ({
        product: i._id,
        name: i.name,
        image: i.image,
        price: i.price,
        quantity: i.quantity,
      }));
      await API.post('/orders', { items, shippingAddress: address, totalPrice });
      clearCart();
      toast.success('Order placed successfully! 🎉');
      navigate('/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
          <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/products')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">Shopping Cart</h1>
        <p className="page-subtitle">{cartItems.length} item(s)</p>
      </div>

      <div className="cart-layout">
        {/* Cart Items */}
        <div className="card" style={{ padding: 0 }}>
          {cartItems.map((item) => (
            <div className="cart-item" key={item._id}>
              {item.image
                ? <img className="cart-item-img" src={item.image} alt={item.name} />
                : <div className="cart-item-img" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', background: 'var(--bg)' }}>📦</div>
              }
              <div className="cart-item-info">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity - 1)}>−</button>
                  <span className="qty-num">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 800, color: 'var(--primary)', fontSize: '1.1rem' }}>
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button className="btn btn-danger btn-sm" style={{ marginTop: '8px' }} onClick={() => removeFromCart(item._id)}>
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="order-summary">
          <h3 style={{ fontWeight: 800, marginBottom: '20px' }}>Order Summary</h3>
          {cartItems.map((i) => (
            <div className="summary-row" key={i._id}>
              <span>{i.name} × {i.quantity}</span>
              <span>${(i.price * i.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <button className="btn btn-primary btn-full" style={{ marginTop: '20px' }} onClick={() => setShowCheckout(true)}>
            Proceed to Checkout
          </button>
          <button className="btn btn-secondary btn-full" style={{ marginTop: '10px' }} onClick={clearCart}>
            Clear Cart
          </button>
        </div>
      </div>

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="modal-overlay" onClick={() => setShowCheckout(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">Shipping Details</h3>
              <button className="modal-close" onClick={() => setShowCheckout(false)}>×</button>
            </div>
            <form onSubmit={handlePlaceOrder}>
              <div className="form-group">
                <label className="form-label">Street Address</label>
                <input className="form-input" placeholder="123 Main St" required
                  value={address.address} onChange={(e) => setAddress({ ...address, address: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" placeholder="New York" required
                  value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Postal Code</label>
                <input className="form-input" placeholder="10001" required
                  value={address.postalCode} onChange={(e) => setAddress({ ...address, postalCode: e.target.value })} />
              </div>
              <div style={{ background: 'var(--bg)', borderRadius: 'var(--radius-sm)', padding: '16px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.1rem' }}>
                  <span>Total to Pay</span>
                  <span style={{ color: 'var(--primary)' }}>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              <button className="btn btn-primary btn-full" type="submit" disabled={placing}>
                {placing ? 'Placing Order...' : '✅ Place Order'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
