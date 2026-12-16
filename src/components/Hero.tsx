import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { PROFILE } from '../data/resume';

interface HeroProps {
  copiedField: string | null;
  onCopy: (value: string, label: string) => void;
}

const CORE_PILLARS = [
  'Agentic Workflows & Claude Code',
  'Node.js, Astro.js & React.js',
  'PHP & Laravel',
  'PostgreSQL & Redis',
  'AWS / Azure / GCP',
  'Docker & Microservices',
  'MQTT & IoT Systems',
  'Grafana & Prometheus',
];

export function Hero({ copiedField, onCopy }: HeroProps) {
  return (
    <section id="overview" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill">
            <span className="status-dot" />
            <span>Software Engineer @ Orane Healthcare Pvt. Ltd.</span>
          </div>

          <h1 className="hero-name">{PROFILE.name}</h1>
          <p className="hero-role">
            {PROFILE.title} <span>/ Agentic Workflows &amp; Production Systems</span>
          </p>
          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-meta-row">
            <span className="hero-meta-item">
              <MapPin size={15} color="var(--accent)" />
              {PROFILE.location}
            </span>
            <span className="hero-meta-item">
              <Mail size={15} color="var(--accent)" />
              {PROFILE.email}
            </span>
            <span className="hero-meta-item">
              <Phone size={15} color="var(--accent)" />
              {PROFILE.phone}
            </span>
          </div>

          <div className="hero-actions">
            <a href="#contact" className="btn btn-primary">
              <Mail size={16} />
              <span>Contact Me</span>
            </a>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => onCopy(PROFILE.email, 'Email')}
            >
              {copiedField === 'Email' ? <Check size={16} /> : <Copy size={16} />}
              <span>{copiedField === 'Email' ? 'Copied Email' : 'Copy Email'}</span>
            </button>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <span>LinkedIn</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <aside className="arch-panel" aria-label="Engineering profile snapshot">
          <div className="arch-panel-header">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <Terminal size={14} color="var(--accent)" />
              system.profile.json
            </span>
            <span className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </div>

          <div className="arch-panel-body">
            <div className="metrics-grid">
              {PROFILE.metrics.map((metric) => (
                <div key={metric.label} className="metric-tile">
                  <div className="metric-label">{metric.label}</div>
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-detail">{metric.detail}</div>
                </div>
              ))}
            </div>

            <div className="arch-stack-preview">
              <div className="arch-stack-title">// Core Production Stack</div>
              <div className="chip-row">
                {CORE_PILLARS.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
