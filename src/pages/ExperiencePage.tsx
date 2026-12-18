import { MapPin } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { experiences } from '../content/experience';

const ExperiencePage = () => (
  <div className="page experience-page">
    <h1 className="page-title">Professional Experience</h1>

    <div className="timeline">
      {experiences.map((exp, idx) => (
        <GlassCard key={idx} hover className="experience-card">
          <div className="experience-header">
            <div>
              <h3 className="experience-role">{exp.role}</h3>
              <h4 className="experience-company">{exp.company}</h4>
              <div className="experience-meta">
                <span className="experience-location">
                  <MapPin size={16} />
                  {exp.location}
                </span>
                <span className="experience-period">{exp.period}</span>
              </div>
            </div>
          </div>
          <ul className="achievement-list">
            {exp.achievements.map((achievement, i) => (
              <li key={i}>{achievement}</li>
            ))}
          </ul>
        </GlassCard>
      ))}
    </div>
  </div>
);

export default ExperiencePage;
