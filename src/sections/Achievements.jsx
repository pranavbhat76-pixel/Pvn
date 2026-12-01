import { Trophy, Award, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { achievements } from '../data/achievements.js';

const ICONS = { Trophy, Award, Users };

export default function Achievements() {
  return (
    <section id="achievements" aria-label="Achievements">
      <div className="container">
        <SectionHeading
          label="04 · Achievements"
          title="Hackathons & competitions"
          intro="What I have competed in so far — and where it is going next."
        />
        <div className="timeline">
          {achievements.map((a, i) => {
            const Icon = ICONS[a.icon] || Trophy;
            return (
              <Reveal key={a.title} delay={i * 0.12} className="timeline-item">
                <span className="timeline-icon">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div className="timeline-card card">
                  <span className="timeline-year">{a.year}</span>
                  <h3 className="timeline-title">{a.title}</h3>
                  <span className="timeline-role">{a.role}</span>
                  <p className="timeline-desc">{a.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
