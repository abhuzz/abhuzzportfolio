import { CalendarDays, Check, Github, Linkedin, MailOpen, MapPin, Phone } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import ContactForm from '../components/ContactForm';
import { BOOKING_URL, CONTACT } from '../content/site';
import { services } from '../content/services';
import { AiCertificates } from '../components/AiSkills';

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
  return (
    <div className="page contact-page">
      <div className="contact-particles">
        {PARTICLES.map((style, i) => (
          <div key={i} className="particle" style={style} />
        ))}
      </div>
      <section className="services" aria-labelledby="services-title">
        <h1 id="services-title" className="page-title">How I Can Help</h1>
        <div className="services-grid">
          {services.map(service => (
            <GlassCard key={service.title} hover className="service-card">
              <h2 className="service-title">{service.title}</h2>
              <p className="service-summary">{service.summary}</p>
              <ul className="service-points">
                {service.points.map(point => (
                  <li key={point}>
                    <Check size={16} aria-hidden="true" /> {point}
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
        <GlassCard className="services-ai">
          <h2 className="section-title">AI licences and certificates</h2>
          <AiCertificates />
        </GlassCard>
        <div className="services-cta">
          {BOOKING_URL && (
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <CalendarDays size={18} aria-hidden="true" /> Book a call
            </a>
          )}
          <a href={`mailto:${CONTACT.email}`} className={`btn ${BOOKING_URL ? 'btn-secondary' : 'btn-primary'}`}>
            <MailOpen size={18} aria-hidden="true" /> Email me
          </a>
        </div>
      </section>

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
                <MapPin size={20} aria-hidden="true" />
                <span>{CONTACT.location}</span>
              </div>
              <div className="contact-item">
                <Phone size={20} aria-hidden="true" />
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </div>
              <div className="contact-item">
                <MailOpen size={20} aria-hidden="true" />
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
              <div className="contact-item">
                <Linkedin size={20} aria-hidden="true" />
                <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer">
                  {CONTACT.linkedin.replace('https://', '')}
                </a>
              </div>
              <div className="contact-item">
                <Github size={20} aria-hidden="true" />
                <a href={CONTACT.github} target="_blank" rel="noopener noreferrer">
                  {CONTACT.github.replace('https://', '')}
                </a>
              </div>
            </div>

            <ContactForm />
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
