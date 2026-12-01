import { Code2, Brain, Server, Layout, Database, Sparkles, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { skillCategories } from '../data/skills.js';

const ICONS = { Code2, Brain, Server, Layout, Database, Sparkles, Wrench };

export default function Skills() {
  return (
    <section id="skills" aria-label="Technical skills">
      <div className="container">
        <SectionHeading
          label="02 · Skills"
          title="Technical toolkit"
          intro="Technologies I work with across the stack — grouped by what I use them for. A skill being listed means I have used it in real projects or coursework, nothing more."
        />
        <div className="skills-grid">
          {skillCategories.map((cat, i) => {
            const Icon = ICONS[cat.icon] || Wrench;
            return (
              <Reveal key={cat.title} delay={i * 0.06} className="skill-card card">
                <div className="skill-card-head">
                  <span className="skill-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <h3>{cat.title}</h3>
                </div>
                <div className="skill-badges">
                  {cat.skills.map((s) => (
                    <span key={s} className="badge">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
