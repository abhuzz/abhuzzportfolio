import { MapPin } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import WarpTimeline from '../magic/WarpTimeline';
import { experiences } from '../content/experience';
import { RoleAiSkills } from '../components/AiSkills';

// "Jan 2026 – Present" → "2026"
const startYear = (period: string) => period.match(/\d{4}/)?.[0] ?? '';

const ExperiencePage = () => (
  <div className="page experience-page">
    <h1 className="page-title">Professional Experience</h1>

    <WarpTimeline>
      {experiences.map((exp, idx) => (
        <div key={idx} className="warp-item">
          <span className="warp-stop" aria-hidden="true">{startYear(exp.period)}</span>
          <GlassCard hover className="experience-card">
            <div className="experience-header">
              <div>
                <h2 className="experience-role">{exp.role}</h2>
                <h3 className="experience-company">{exp.company}</h3>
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
            {exp.aiSkills && <RoleAiSkills skills={exp.aiSkills} />}
          </GlassCard>
        </div>
      ))}
    </WarpTimeline>
  </div>
);

export default ExperiencePage;
