import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/resume';

interface EducationAndContactProps {
  copiedField: string | null;
  onCopy: (value: string, label: string) => void;
}

export function EducationAndContact({ copiedField, onCopy }: EducationAndContactProps) {
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry${senderName ? ` from ${senderName}` : ''}`
    );
    const body = encodeURIComponent(
      `${message}\n\n---\nFrom: ${senderName || 'Visitor'}\nEmail: ${senderEmail || 'Not provided'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <section id="education" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <GraduationCap size={14} />
              Education &amp; Background
            </span>
            <h2 className="section-title">Academic Foundation &amp; Languages</h2>
          </div>

          <div className="two-col-grid">
            <article className="info-card">
              <div className="exp-top" style={{ marginBottom: 12 }}>
                <div>
                  <h3 className="exp-role" style={{ fontSize: '1.2rem' }}>
                    {PROFILE.education.degree}
                  </h3>
                  <div className="exp-company">{PROFILE.education.institution}</div>
                </div>
                <span className="badge">{PROFILE.education.period}</span>
              </div>
              <p className="project-summary">
                Built a foundation in commerce and e-commerce systems before transitioning into
                full-time backend &amp; fullstack software engineering.
              </p>
            </article>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <article className="info-card">
                <div className="skill-card-head" style={{ marginBottom: 12 }}>
                  <h3 className="skill-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Globe size={16} color="var(--accent)" />
                    Languages Spoken
                  </h3>
                </div>
                <div className="chip-row">
                  {PROFILE.languages.map((lang) => (
                    <span key={lang} className="chip chip-accent">
                      {lang}
                    </span>
                  ))}
                </div>
              </article>

              <article className="info-card">
                <div className="skill-card-head" style={{ marginBottom: 8 }}>
                  <h3 className="skill-card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Award size={16} color="var(--accent)" />
                    Algorithmic Problem Solving
                  </h3>
                </div>
                <p className="project-summary">
                  Solved <strong>100+ Data Structures and Algorithms (DSA)</strong> problems,
                  reinforcing clean complexity trade-offs in production APIs and database queries.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Mail size={14} />
              Get In Touch
            </span>
            <h2 className="section-title">Let&apos;s Build Scalable Systems Together</h2>
            <p className="section-desc">
              Reach out directly for backend architecture, fullstack development, or AI integration
              opportunities.
            </p>
          </div>

          <div className="two-col-grid">
            <div className="info-card">
              <h3 className="skill-card-title" style={{ fontSize: '1.15rem' }}>
                Direct Contact Channels
              </h3>

              <div className="contact-list">
                <div className="contact-row">
                  <div className="contact-left">
                    <div className="contact-icon">
                      <Mail size={17} />
                    </div>
                    <div>
                      <div className="contact-label">Email</div>
                      <a href={`mailto:${PROFILE.email}`} className="contact-value">
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onCopy(PROFILE.email, 'Email')}
                    aria-label="Copy email address"
                  >
                    {copiedField === 'Email' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="contact-row">
                  <div className="contact-left">
                    <div className="contact-icon">
                      <Phone size={17} />
                    </div>
                    <div>
                      <div className="contact-label">Phone</div>
                      <a href={`tel:${PROFILE.phone}`} className="contact-value">
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => onCopy(PROFILE.phone, 'Phone')}
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'Phone' ? <Check size={15} /> : <Copy size={15} />}
                  </button>
                </div>

                <div className="contact-row">
                  <div className="contact-left">
                    <div className="contact-icon">
                      <MapPin size={17} />
                    </div>
                    <div>
                      <div className="contact-label">Location</div>
                      <div className="contact-value">{PROFILE.location}</div>
                    </div>
                  </div>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-row"
                  style={{ transition: 'border-color 0.18s ease' }}
                >
                  <div className="contact-left">
                    <div className="contact-icon">
                      <ArrowUpRight size={17} />
                    </div>
                    <div>
                      <div className="contact-label">LinkedIn</div>
                      <div className="contact-value">linkedin.com/in/sivaneshan-s-b811b321a</div>
                    </div>
                  </div>
                  <ArrowUpRight size={16} color="var(--text-muted)" />
                </a>
              </div>
            </div>

            <form className="info-card contact-form-card" onSubmit={handleSubmit}>
              <h3 className="skill-card-title" style={{ fontSize: '1.15rem', marginBottom: 16 }}>
                Send a Quick Message
              </h3>
              <div className="form-grid">
                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    placeholder="Alex Morgan"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="field-input"
                    placeholder="alex@company.com"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-message" className="field-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    className="field-textarea"
                    placeholder="Tell me about your role, project, or architecture challenge..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                  <Send size={15} />
                  <span>Open in Email Client</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
