import { Shield, Lock, Eye, FileText } from 'lucide-react';

const sections = [
  {
    icon: FileText,
    title: 'Information We Collect',
    body: 'We collect info you give us when creating an account, placing an order, or reaching out — things like your name, email, address, phone, and payment details.'
  },
  {
    icon: Eye,
    title: 'How We Use It',
    body: 'We use your info to process orders, provide support, improve the site, and send marketing emails (only if you opt in). We never sell your data.'
  },
  {
    icon: Lock,
    title: 'Data Security',
    body: 'We use industry-standard security to protect your info. Payment data is encrypted with SSL. We take unauthorized access seriously.'
  },
  {
    icon: Shield,
    title: 'Your Rights',
    body: 'You can access, update, or delete your personal info anytime through your account settings or by contacting us.'
  }
];

export default function PrivacyPolicy() {
  return (
    <div className="container" style={{ padding: '80px 20px', maxWidth: '800px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span className="hero-badge">Privacy</span>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Privacy <strong>Policy</strong></h1>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>How we handle your data.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
        {sections.map(({ icon: Icon, title, body }) => (
          <section key={title}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '20px' }}>
              <Icon size={24} style={{ color: '#EAB308' }} />
              <h2 style={{ fontSize: '1.8rem', margin: 0 }}>{title}</h2>
            </div>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: '1.8' }}>{body}</p>
          </section>
        ))}
      </div>

      <div style={{ marginTop: '60px', padding: '30px', background: 'rgba(255,255,255,0.03)', borderRadius: '24px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.9rem' }}>Last updated: May 5, 2026 · Questions? Email privacy@ethosmodern.com</p>
      </div>
    </div>
  );
}
