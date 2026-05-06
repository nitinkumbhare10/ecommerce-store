import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function Wishlist() {
  const { wishlist } = useCart();

  if (!wishlist.length) {
    return (
      <div className="container empty-state">
        <h2>Nothing saved yet</h2>
        <p>Heart items to save them for later.</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={20} /> Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{padding: '60px 32px', minHeight: '60vh'}}>
      <h1 className="page-header">Wishlist</h1>
      <div className="wishlist-grid">
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
