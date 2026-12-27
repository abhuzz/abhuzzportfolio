import { Link } from 'react-router';
import { ArrowRight, Award, Bot, BrainCircuit, Cpu, ExternalLink, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';
import { aiCapabilities, aiChips, certificates } from '../content/ai';

const ICONS = [Bot, Cpu, BrainCircuit, Sparkles];

// The licences and certificates, each linking to its public page when the link is known.
export const AiCertificates = () => (
  <ul className="ai-certificates" aria-label="AI licences and certificates">
    {certificates.map(cert => (
      <li key={cert.title} className="ai-certificate">
        <Award size={18} aria-hidden="true" />
        <span>
          <strong>{cert.title}</strong>
          <small>{cert.issuer}</small>
        </span>
        {cert.url && (
          <a href={cert.url} target="_blank" rel="noopener noreferrer" aria-label={`View certificate: ${cert.title}`}>
            View <ExternalLink size={14} aria-hidden="true" />
          </a>
        )}
      </li>
    ))}
  </ul>
);

// Home page: a short strip with the main AI skills and a link to the details.
export const AiSkillsStrip = () => (
  <GlassCard className="ai-strip">
    <span className="featured-kicker">AI skills</span>
    <h2 className="ai-strip-title">Building with AI, not just using it</h2>
    <p className="ai-strip-text">{certificates.length} AI certificates, covering agents, edge AI and AI in the product architecture.</p>
    <ul className="ai-chips" aria-label="AI skills">
      {aiChips.map(chip => (
        <li key={chip} className="ai-chip">{chip}</li>
      ))}
    </ul>
    <Link to="/about#ai-skills" className="btn btn-secondary" viewTransition>
      See my AI skills <ArrowRight size={16} aria-hidden="true" />
    </Link>
  </GlassCard>
);

// About page: what the skills mean in practice, then the certificates behind them.
export const AiSkillsSection = () => (
  <GlassCard>
    <h2 id="ai-skills" className="section-title">AI Skills</h2>
    <p className="section-text">
      I bring AI into mobile products with the same care as any other part of the architecture. These are the areas,
      each backed by a licence or certificate.
    </p>
    <ul className="ai-capabilities">
      {aiCapabilities.map((item, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <li key={item.title} className="ai-capability">
            <span className="ai-capability-icon" aria-hidden="true"><Icon size={22} /></span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <small>Certificate: {item.certificate}</small>
          </li>
        );
      })}
    </ul>
    <h3 className="ai-subtitle">Licences and certificates</h3>
    <AiCertificates />
  </GlassCard>
);

// Experience page: AI skills that apply to one role, as chips.
export const RoleAiSkills = ({ skills }: { skills: string[] }) => (
  <div className="ai-role">
    <span className="ai-role-label"><Sparkles size={14} aria-hidden="true" /> AI skills</span>
    <ul className="ai-chips" aria-label="AI skills for this role">
      {skills.map(skill => (
        <li key={skill} className="ai-chip">{skill}</li>
      ))}
    </ul>
  </div>
);
