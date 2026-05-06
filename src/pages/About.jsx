import { Target, Award, Users } from 'lucide-react';

const cardStyle = {
  background: 'rgba(255,255,255,0.03)',
  padding: '40px',
  borderRadius: '24px',
  border: '1px solid rgba(255,255,255,0.05)'
};

const iconColor = { color: '#EAB308', marginBottom: '20px' };

export default function About() {
  return (
    <div className="container" style={{ padding: '80px 20px' }}>
      <section style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>About <strong>Us</strong></h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
          My Store was created to sell products online.
        </p>
      </section>

      <div className="product-grid" style={{ gap: '30px', marginBottom: '80px' }}>
        <div style={cardStyle}>
          <Target size={32} style={iconColor} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Our Mission</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>High-quality, ethically sourced products that blend modern design with lasting durability.</p>
        </div>
        <div style={cardStyle}>
          <Award size={32} style={iconColor} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Quality First</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>We work with top artisans and manufacturers. Every piece meets our standards before it hits the store.</p>
        </div>
        <div style={cardStyle}>
          <Users size={32} style={iconColor} />
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Community</h3>
          <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: '1.6' }}>More than a store — we're a community of people who care about good design and the details that matter.</p>
        </div>
      </div>

      <section style={{ maxWidth: '800px', margin: '0 auto', ...cardStyle, padding: '60px', borderRadius: '32px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Stay in the loop</h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', marginBottom: '30px' }}>Follow us or subscribe for the latest drops and exclusive offers.</p>
        <button className="btn-primary" style={{ margin: '0 auto' }}>Subscribe Now</button>
      </section>
    </div>
  );
}
