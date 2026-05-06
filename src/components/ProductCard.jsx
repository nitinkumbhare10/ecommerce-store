import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, wishlist } = useCart();
  const wishlisted = wishlist.some(i => i.id === product.id);

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        <div className="product-badge">{product.category}</div>
        <div className="product-actions">
          <button
            onClick={() => toggleWishlist(product)}
            className="action-btn"
            style={wishlisted ? { backgroundColor: 'var(--secondary)', color: 'white' } : {}}
          >
            <Heart size={20} className={wishlisted ? "fill-current" : ""} />
          </button>
          <Link to={`/product/${product.id}`} className="action-btn">
            <Eye size={20} />
          </Link>
          <button onClick={() => addToCart(product)} className="action-btn">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>

      <div className="product-details">
        <div>
          <div className="product-meta">
            <span>★ {product.rating}</span>
            <span>({product.reviews} reviews)</span>
          </div>
          <h3 className="product-title">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
        </div>
        <div className="product-footer">
          <span className="product-price">₹{product.price.toFixed(2)}</span>
          <button onClick={() => addToCart(product)} className="add-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}
