import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { ArrowLeft } from 'lucide-react';

export default function Cart() {
  const { cart, cartTotal, cartCount } = useCart();

  if (!cart.length) {
    return (
      <div className="container empty-state">
        <h2>Your Cart is Empty</h2>
        <p>Browse our collection and add something you like.</p>
        <Link to="/" className="btn-primary">
          <ArrowLeft size={20} /> Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{padding: '60px 32px'}}>
      <h1 className="page-header">Shopping Cart ({cartCount})</h1>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => <CartItem key={item.id} item={item} />)}
          <div style={{marginTop: '24px'}}>
            <Link to="/" style={{display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)'}}>
              <ArrowLeft size={16} /> Continue Shopping
            </Link>
          </div>
        </div>

        <div>
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span style={{color: 'var(--secondary)'}}>Free</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn-primary checkout-btn">Proceed to Checkout</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
