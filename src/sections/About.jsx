import { GraduationCap, MapPin, University, Code2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { profile } from '../data/profile.js';

export default function About() {
  return (
    <section id="about" aria-label="About me">
      <div className="container">
        <SectionHeading
          label="01 · About"
          title="A developer who learns by building"
        />
        <div className="about-grid">
          <Reveal className="about-text">
            {profile.about.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.15} className="about-facts card">
            <h3 className="facts-title">Quick facts</h3>
            <ul role="list">
              <li>
                <GraduationCap size={17} aria-hidden="true" />
                <div>
                  <strong>B.E. CSE, 2025–2029</strong>
                  <span>PESITM Shivamogga · VTU</span>
                </div>
              </li>
              <li>
                <Code2 size={17} aria-hidden="true" />
                <div>
                  <strong>Current focus</strong>
                  <span>Full-stack development &amp; AI integration</span>
                </div>
              </li>
              <li>
                <MapPin size={17} aria-hidden="true" />
                <div>
                  <strong>Location</strong>
                  <span>{profile.location}</span>
                </div>
              </li>
              <li>
                <University size={17} aria-hidden="true" />
                <div>
                  <strong>CGPA</strong>
                  <span>8.50 / 10</span>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
