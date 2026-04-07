import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/AppContext';
import { useAuth } from '../context/AppContext';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="card product-card">
      <div className="product-img-wrap">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="product-img-placeholder">📦</div>
        )}
        <span className="product-badge">{product.category}</span>
      </div>
      <div className="product-body">
        <div className="product-category">{product.category}</div>
        <div className="product-name">{product.name}</div>
        <div className="product-desc">{product.description}</div>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className={`product-stock ${product.stock === 0 ? 'out-of-stock' : ''}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>
        <button
          className="btn btn-primary btn-full"
          onClick={handleAddToCart}
          disabled={product.stock === 0}
          style={{ marginTop: '12px' }}
        >
          {product.stock === 0 ? 'Out of Stock' : '🛒 Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
