import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Contact from './pages/Contact';
import ReturnShipping from './pages/ReturnShipping';
import PrivacyPolicy from './pages/PrivacyPolicy';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="nav-brand" style={{marginBottom: '16px'}}>My Store</div>
            <p style={{color: 'var(--text-muted)'}}>
              Buy products here.
            </p>
          </div>
          <div>
            <h4 className="footer-title">Quick Links</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/#products">Collections</Link>
              <Link to="/about">About Us</Link>
            </div>
          </div>
          <div>
            <h4 className="footer-title">Support</h4>
            <div className="footer-links">
              <Link to="/contact">Contact Us</Link>
              <Link to="/shipping-returns">Shipping</Link>
              <Link to="/shipping-returns">Returns</Link>
            </div>
          </div>
          <div>
            <h4 className="footer-title">Newsletter</h4>
            <p style={{color: 'var(--text-muted)', marginBottom: '16px'}}>Get updates on new drops.</p>
            <div style={{display: 'flex', gap: '8px'}}>
              <input type="email" placeholder="Email" style={{padding: '12px', border: '1px solid var(--border)', borderRadius: '4px', flexGrow: 1}} />
              <button className="btn-primary" style={{padding: '12px 24px'}}>Join</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 My Store. All rights reserved.</p>
          <div style={{display: 'flex', gap: '24px'}}>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/contact">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <div style={{minHeight: '100vh', display: 'flex', flexDirection: 'column'}}>
          <Navbar />
          <main style={{flexGrow: 1}}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/shipping-returns" element={<ReturnShipping />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
