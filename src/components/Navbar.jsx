import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Search, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount, wishlist } = useCart();

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-brand">
          My Store
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/#products">Collections</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="nav-actions">
          <button className="nav-icon" aria-label="Search">
            <Search size={20} />
          </button>
          <Link to="/wishlist" className="nav-icon" aria-label="Wishlist">
            <Heart size={20} className={wishlist.length > 0 ? "fill-secondary text-secondary" : ""} />
            {wishlist.length > 0 && <span className="cart-badge" style={{backgroundColor: 'var(--primary)'}}>{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className="nav-icon" aria-label="Cart">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </nav>
  );
}
