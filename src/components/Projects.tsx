import { Layers } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/resume';

const CATEGORIES: Array<'All' | ProjectItem['category']> = [
  'All',
  'AI & Automation',
  'IoT & Real-Time',
  'E-Commerce',
  'FinTech & Microservices',
];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectItem['category']>('All');

  const visibleProjects =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Layers size={14} />
            Selected Projects
          </span>
          <h2 className="section-title">Systems Shipped to Production</h2>
          <p className="section-desc">
            From AI-powered event automation and IoT messaging backends to agricultural commerce
            and multi-module FinTech microservices.
          </p>
        </div>

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by domain">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <span className="skill-count">
            Showing {visibleProjects.length} of {PROJECTS.length} projects
          </span>
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={`project-card ${project.subModules ? 'full-span' : ''}`}
            >
              <div className="project-head">
                <div>
                  <span className="project-num">PROJECT {project.number}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                </div>
                <span className="chip chip-accent">{project.category}</span>
              </div>

              <p className="project-summary">{project.summary}</p>

              <ul className="project-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              {project.subModules && (
                <div className="submodules-grid">
                  {project.subModules.map((sub) => (
                    <div key={sub.name} className="submodule-card">
                      <h4 className="submodule-title">{sub.name}</h4>
                      <p className="submodule-desc">{sub.description}</p>
                    </div>
                  ))}
                </div>
              )}

              <div className="chip-row" style={{ marginTop: 'auto', paddingTop: 6 }}>
                {project.techStack.map((tech) => (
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
