import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import { Truck, ShieldCheck } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => { clearCart(); navigate('/'); }, 5000);
  };

  if (done) {
    return (
      <div className="container empty-state">
        <h1 style={{fontSize: '48px', marginBottom: '24px'}}>Order Confirmed</h1>
        <p>Thanks for your order! Your items are on the way.</p>
        <p style={{fontSize: '14px', marginTop: '16px'}}>Redirecting to home...</p>
      </div>
    );
  }

  if (!cart.length) {
    return (
      <div className="container empty-state">
        <h2>Your cart is empty</h2>
        <Link to="/" style={{color: 'var(--secondary)', textDecoration: 'underline'}}>Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{padding: '60px 32px'}}>
      <h1 className="page-header">Checkout</h1>
      <div className="checkout-layout">
        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h3><span className="step-number">1</span> Shipping Information</h3>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input required type="text" className="form-input" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input required type="text" className="form-input" />
              </div>
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input required type="email" className="form-input" />
            </div>
            <div className="form-group">
              <label>Full Address</label>
              <input required type="text" className="form-input" />
            </div>
          </div>

          <div className="form-section">
            <h3><span className="step-number">2</span> Payment Method</h3>
            <div className="payment-box">
              <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                <Truck color="var(--secondary)" />
                <div>
                  <div style={{fontWeight: 600}}>Cash on Delivery</div>
                  <div style={{fontSize: '12px', color: 'var(--text-muted)'}}>Pay when you receive the order</div>
                </div>
              </div>
              <div style={{width: '20px', height: '20px', borderRadius: '50%', border: '4px solid var(--secondary)'}}></div>
            </div>
          </div>

          <button type="submit" className="btn-primary checkout-btn">
            Pay ₹{cartTotal.toFixed(2)}
          </button>
        </form>

        <div>
          <div className="order-summary">
            <h3 style={{marginBottom: '32px'}}>Order Summary</h3>
            <div style={{display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px'}}>
              {cart.map(item => (
                <div key={item.id} style={{display: 'flex', gap: '16px', alignItems: 'center'}}>
                  <img src={item.image} alt={item.name} style={{width: '60px', height: '60px', borderRadius: '4px', objectFit: 'cover'}} />
                  <div style={{flexGrow: 1}}>
                    <div style={{fontSize: '14px', fontWeight: 500}}>{item.name}</div>
                    <div style={{fontSize: '12px', color: 'var(--text-muted)'}}>Qty: {item.quantity}</div>
                  </div>
                  <div style={{fontWeight: 600}}>₹{(item.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>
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
              <span style={{color: 'var(--secondary)'}}>₹{cartTotal.toFixed(2)}</span>
            </div>
            <div style={{marginTop: '32px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--text-muted)', justifyContent: 'center'}}>
              <ShieldCheck size={16} /> SSL Encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
