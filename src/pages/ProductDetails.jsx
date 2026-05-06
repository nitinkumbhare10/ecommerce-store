import { useParams, Link, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Shield, Truck, Heart } from 'lucide-react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, wishlist } = useCart();

  const product = products.find(p => p.id === parseInt(id));
  const wishlisted = product ? wishlist.some(i => i.id === product.id) : false;

  if (!product) {
    return (
      <div className="container empty-state">
        <h2>Product Not Found</h2>
        <Link to="/" className="btn-primary">Return Home</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{paddingBottom: '80px'}}>
      <button onClick={() => navigate(-1)} style={{display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', marginTop: '40px', fontWeight: 600}}>
        <ArrowLeft size={16} /> Back
      </button>

      <div className="product-details-container">
        <div className="product-gallery">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info-wrapper">
          <div className="pd-badge">{product.category}</div>
          <h1 className="pd-title">{product.name}</h1>
          <div className="pd-price">₹{product.price.toFixed(2)}</div>
          <p className="pd-description">{product.description}</p>

          <div className="pd-actions">
            <button className="btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
            <button
              className="pd-wishlist-btn"
              onClick={() => toggleWishlist(product)}
              style={wishlisted ? { backgroundColor: 'var(--secondary)', color: '#000', borderColor: 'var(--secondary)' } : {}}
            >
              <Heart size={24} className={wishlisted ? "fill-current" : ""} />
            </button>
          </div>

          <div className="pd-meta">
            <div className="pd-meta-item">
              <Truck size={20} />
              <span>Free shipping on all orders</span>
            </div>
            <div className="pd-meta-item">
              <Shield size={20} />
              <span>2-year warranty included</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
