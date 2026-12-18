import { useState } from 'react';
import { MapPin, Phone, MailOpen, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react';
import GlassCard from '../components/GlassCard';

// A fixed pseudo-random sequence: the particles look scattered, never jump
// on re-render, and match between the pre-rendered HTML and the browser.
const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const random = seeded(42);
const PARTICLES = Array.from({ length: 20 }, () => ({
  left: `${(random() * 100).toFixed(2)}%`,
  animationDelay: `${(random() * 5).toFixed(2)}s`,
  animationDuration: `${(5 + random() * 10).toFixed(2)}s`,
}));

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const form = e.target as HTMLFormElement;
      const response = await fetch('https://formsubmit.co/koratabhaym@gmail.com', {
        method: 'POST',
        body: new FormData(form),
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus({
          type: 'success',
          message: 'Message transmitted successfully! I\'ll reach back through the cosmos soon. 🚀'
        });
        setFormData({ name: '', email: '', mobile: '', message: '' });
      } else {
        throw new Error('Failed to send');
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Transmission failed. Please use the direct contact links above or try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="page contact-page">
      <div className="contact-particles">
        {PARTICLES.map((style, i) => (
          <div key={i} className="particle" style={style} />
        ))}
      </div>
      <div className="contact-container">
        <div className="contact-grid">
          <GlassCard className="contact-content">
            <div className="neural-network">
              <svg viewBox="0 0 400 400" className="neural-svg">
                <defs>
                  <linearGradient id="neuralGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="120" cy="80" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="200" cy="60" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="280" cy="90" r="4" fill="#06b6d4" className="neural-node" />
                <circle cx="350" cy="50" r="4" fill="#06b6d4" className="neural-node" />
                <line x1="50" y1="50" x2="120" y2="80" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
                <line x1="120" y1="80" x2="200" y2="60" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
                <line x1="200" y1="60" x2="280" y2="90" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
                <line x1="280" y1="90" x2="350" y2="50" stroke="url(#neuralGradient)" strokeWidth="1" className="neural-line" />
              </svg>
            </div>
            <h2 className="section-title">Get In Touch</h2>

            <div className="contact-info">
              <div className="contact-item">
                <MapPin size={20} />
                <span>Surat, Gujarat, India</span>
              </div>
              <div className="contact-item">
                <Phone size={20} />
                <a href="tel:+919998529350">+91 9998529350</a>
              </div>
              <div className="contact-item">
                <MailOpen size={20} />
                <a href="mailto:koratabhaym@gmail.com">koratabhaym@gmail.com</a>
              </div>
              <div className="contact-item">
                <Linkedin size={20} />
                <a href="https://linkedin.com/in/abhaykorat" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/abhaykorat
                </a>
              </div>
              <div className="contact-item">
                <Github size={20} />
                <a href="https://github.com/abhuzz" target="_blank" rel="noopener noreferrer">
                  github.com/abhuzz
                </a>
              </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <input type="hidden" name="_subject" value="New Contact from Portfolio" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />

              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <div className="holographic-input-wrapper">
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <div className="holographic-input-wrapper">
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="your.email@example.com"
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="mobile">Mobile</label>
                <div className="holographic-input-wrapper">
                  <input
                    id="mobile"
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91-XXXXXXXXXX"
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <div className="holographic-input-wrapper">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Your message or project inquiry..."
                    disabled={loading}
                    className="holographic-input"
                  />
                  <div className="scan-line" />
                </div>
              </div>

              {status.message && (
                <div className={`status-message ${status.type}`}>
                  {status.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary cosmic-button"
                disabled={loading || !formData.name || !formData.email || !formData.message}
              >
                {loading ? (
                  <>
                    <div className="orbital-spinner">
                      <div className="orbit" />
                      <div className="orbit" />
                      <div className="orbit" />
                    </div>
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
                <div className="button-glow" />
              </button>
            </form>
          </GlassCard>
          <div className="contact-visual">
            <div className="astronaut-wrapper">
              <img src="/contact_us.png" alt="Abhay in Space" className="astronaut-image" />
              <div className="visual-glow" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
