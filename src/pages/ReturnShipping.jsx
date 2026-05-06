import { Truck, RotateCcw, Clock, ShieldCheck } from 'lucide-react';

const panelStyle = {
  background: 'rgba(255,255,255,0.03)',
  padding: '40px',
  borderRadius: '32px',
  border: '1px solid rgba(255,255,255,0.05)'
};

export default function ReturnShipping() {
  return (
    <div className="container" style={{ padding: '80px 20px', maxWidth: '1000px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span className="hero-badge">Policy</span>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Shipping & <strong>Returns</strong></h1>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>Everything about delivery and returns in one place.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '30px', marginBottom: '60px' }}>
        <div style={panelStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
            <Truck size={28} style={{ color: '#EAB308' }} />
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Shipping</h2>
          </div>
          <ul style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '2', listStyle: 'none', padding: 0 }}>
            <li>• Free standard shipping on orders over ₹4,000</li>
            <li>• Standard delivery: 3-5 business days</li>
            <li>• Express delivery (1-2 days) available at extra cost</li>
            <li>• We ship to all major Indian cities</li>
            <li>• Tracking info sent via email after dispatch</li>
          </ul>
        </div>

        <div style={panelStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' }}>
            <RotateCcw size={28} style={{ color: '#EAB308' }} />
            <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Returns</h2>
          </div>
          <ul style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '2', listStyle: 'none', padding: 0 }}>
            <li>• 30-day return window</li>
            <li>• Items must be unused and in original packaging</li>
            <li>• Free returns on damaged or incorrect items</li>
            <li>• Refunds processed within 7-10 business days</li>
            <li>• Sale items: exchange only</li>
          </ul>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        {[
          { icon: Clock, title: 'Fast Processing', desc: 'Orders before 12 PM ship same day.' },
          { icon: ShieldCheck, title: 'Secure Packaging', desc: 'Every item is carefully packed to avoid damage.' },
          { icon: RotateCcw, title: 'Easy Tracking', desc: 'Track your package in real-time.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} style={{ textAlign: 'center', padding: '30px' }}>
            <Icon size={32} style={{ color: '#EAB308', marginBottom: '15px' }} />
            <h3>{title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' }}>{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
