import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth, useCart } from '../context/AppContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => pathname === path ? 'nav-link active' : 'nav-link';

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <span className="navbar-brand" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          🛍️ ShopZone
        </span>

        <div className="navbar-links">
          <button className={isActive('/')} onClick={() => navigate('/')}>Home</button>
          <button className={isActive('/products')} onClick={() => navigate('/products')}>Products</button>

          {/* Cart icon with item count badge */}
          {user && (
            <button className="nav-cart" onClick={() => navigate('/cart')}>
              🛒 Cart
              {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
            </button>
          )}

          {user ? (
            <>
              {/* Show Orders for regular users */}
              {user.role === 'user' && (
                <button className={isActive('/orders')} onClick={() => navigate('/orders')}>My Orders</button>
              )}
              {/* Admin dashboard link */}
              {user.role === 'admin' && (
                <button className={isActive('/admin')} onClick={() => navigate('/admin')}>Dashboard</button>
              )}
              <div className="nav-user">
                <div className="user-avatar">{user.name[0].toUpperCase()}</div>
                <button className="nav-link" onClick={handleLogout}>Logout</button>
              </div>
            </>
          ) : (
            <>
              <button className={isActive('/login')} onClick={() => navigate('/login')}>Login</button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/register')}>Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
