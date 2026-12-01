import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import { projects } from '../data/projects.js';

export default function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" aria-label="Featured projects">
      <div className="container">
        <SectionHeading
          label="03 · Projects"
          title="Featured projects"
          intro="Work I have actually built — described as implemented, nothing more. Click a card for the full breakdown."
        />
        <div className="projects-grid">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12}>
              <button className="project-card" onClick={() => setSelected(p)}>
                <div className="project-card-top">
                  <div>
                    <h3 className="project-title">{p.title}</h3>
                    <span className="project-category">{p.category}</span>
                  </div>
                  <span className="project-number">PROJECT {p.number}</span>
                </div>
                <p className="project-card-body">{p.overview}</p>
                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="badge">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="project-open-hint">
                  View details <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {selected && (
        <ProjectModal project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
