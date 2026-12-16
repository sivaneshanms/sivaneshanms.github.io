import { Briefcase, Calendar, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/resume';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Briefcase size={14} />
            Work Experience
          </span>
          <h2 className="section-title">Production Engineering &amp; Leadership</h2>
          <p className="section-desc">
            Over 4 years maintaining high-scale production applications (15L+ users), building
            agentic workflows, and leading cross-border backend &amp; IoT deliveries.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp) => (
            <article key={exp.id} className="exp-card">
              <div className="exp-top">
                <div>
                  <h3 className="exp-role">{exp.role}</h3>
                  <div className="exp-company">{exp.company}</div>
                </div>

                <div className="exp-badges">
                  <span className={`badge ${exp.current ? 'badge-live' : ''}`}>
                    <Calendar size={13} />
                    {exp.period}
                    {exp.duration ? ` (${exp.duration})` : ''}
                  </span>
                  {exp.teamSize && (
                    <span className="badge">
                      <Users size={13} />
                      {exp.teamSize}
                    </span>
                  )}
                </div>
              </div>

              <ul className="exp-list">
                {exp.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>

              <div className="chip-row">
                {exp.stack.map((tech) => (
                  <span key={tech} className="chip">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
