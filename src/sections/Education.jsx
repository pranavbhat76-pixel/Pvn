import { GraduationCap, Calendar, BookOpen, Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import { education } from '../data/education.js';

export default function Education() {
  return (
    <section id="education" aria-label="Education">
      <div className="container">
        <SectionHeading
          label="05 · Education"
          title="Academic journey"
          intro="Where I am studying, what I am studying, and how it is going."
        />
        <Reveal>
          <div className="edu-card card">
            <span className="edu-icon">
              <GraduationCap size={28} aria-hidden="true" />
            </span>
            <div>
              <h3 className="edu-degree">B.E. Computer Science and Engineering</h3>
              <p className="edu-school">{education[0].institution}</p>
              <p className="edu-school">{education[0].university}</p>
              <div className="edu-meta">
                <span className="badge">
                  <Calendar size={13} aria-hidden="true" style={{ verticalAlign: '-2px' }} />{' '}
                  {education[0].period}
                </span>
                <span className="badge">
                  <Star size={13} aria-hidden="true" style={{ verticalAlign: '-2px' }} />{' '}
                  {education[0].score}
                </span>
                <span className="badge">
                  <BookOpen size={13} aria-hidden="true" style={{ verticalAlign: '-2px' }} />{' '}
                  Full-time undergraduate
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
