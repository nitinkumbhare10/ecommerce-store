import { Mail, Phone, MapPin, Send } from 'lucide-react';

const inputStyle = {
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(255,255,255,0.1)',
  padding: '15px 20px',
  borderRadius: '12px',
  color: 'white'
};

const panelStyle = {
  background: 'rgba(255,255,255,0.03)',
  padding: '40px',
  borderRadius: '32px',
  border: '1px solid rgba(255,255,255,0.05)'
};

const iconWrap = {
  background: 'rgba(234, 179, 8, 0.1)',
  padding: '12px',
  borderRadius: '12px'
};

export default function Contact() {
  return (
    <div className="container" style={{ padding: '80px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span className="hero-badge">Get in Touch</span>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>We'd Love to <strong>Hear From You</strong></h1>
        <p style={{ color: 'rgba(255,255,255,0.6)' }}>Questions? We're here to help.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
        <div style={panelStyle}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Contact Info</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            {[
              { icon: <Mail size={24} style={{ color: '#EAB308' }} />, label: 'Email', value: 'support@ethosmodern.com' },
              { icon: <Phone size={24} style={{ color: '#EAB308' }} />, label: 'Phone', value: '+91 98765 43210' },
              { icon: <MapPin size={24} style={{ color: '#EAB308' }} />, label: 'Address', value: '123 Design District, Cyber Hub, Gurugram, India' },
            ].map(({ icon, label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={iconWrap}>{icon}</div>
                <div>
                  <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.4)', marginBottom: '4px' }}>{label}</p>
                  <p style={{ fontSize: '1.1rem' }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={panelStyle}>
          <h2 style={{ fontSize: '1.8rem', marginBottom: '30px' }}>Send a Message</h2>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <input type="text" placeholder="Name" style={inputStyle} />
              <input type="email" placeholder="Email" style={inputStyle} />
            </div>
            <input type="text" placeholder="Subject" style={inputStyle} />
            <textarea placeholder="Message" rows="5" style={{ ...inputStyle, resize: 'none' }}></textarea>
            <button className="btn-primary" type="button" style={{ width: '100%' }}>
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
