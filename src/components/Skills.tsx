import { Cpu, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/resume';

const GROUPS: Array<'All' | SkillCategory['group']> = [
  'All',
  'Backend & Data',
  'Cloud & DevOps',
  'AI & Real-Time',
  'Frontend',
  'Security & Analytics',
  'Workflow & Other',
];

export function Skills() {
  const [activeGroup, setActiveGroup] = useState<'All' | SkillCategory['group']>('All');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return SKILL_CATEGORIES.filter((cat) => activeGroup === 'All' || cat.group === activeGroup)
      .map((cat) => {
        if (!normalized) return cat;
        const matchesTitle = cat.label.toLowerCase().includes(normalized);
        const matchingItems = cat.items.filter((item) =>
          item.toLowerCase().includes(normalized)
        );
        if (matchesTitle) return cat;
        if (matchingItems.length > 0) return { ...cat, items: matchingItems };
        return null;
      })
      .filter((cat): cat is SkillCategory => cat !== null);
  }, [activeGroup, query]);

  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Cpu size={14} />
            Technical Skills
          </span>
          <h2 className="section-title">Full-Stack, Cloud &amp; AI Capabilities</h2>
          <p className="section-desc">
            Filter by engineering domain or search across all 13 technical skill categories from
            backend frameworks and cloud infrastructure to observability and AI integrations.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Filter skills by group">
            {GROUPS.map((group) => (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={activeGroup === group}
                className={`filter-tab ${activeGroup === group ? 'active' : ''}`}
                onClick={() => setActiveGroup(group)}
              >
                {group}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <Search size={15} className="search-input-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search skills (e.g. Claude, AWS, MQTT)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search technical skills"
            />
          </div>
        </div>

        {filteredCategories.length === 0 ? (
          <div className="info-card" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
            No skills matched &ldquo;{query}&rdquo;. Try clearing the search filter.
          </div>
        ) : (
          <div className="skills-grid">
            {filteredCategories.map((category) => (
              <article key={category.id} className="skill-card">
                <div className="skill-card-head">
                  <h3 className="skill-card-title">{category.label}</h3>
                  <span className="skill-count">{category.items.length}</span>
                </div>
                <div className="chip-row">
                  {category.items.map((skill) => (
                    <span key={skill} className="chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
