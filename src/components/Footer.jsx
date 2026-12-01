import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile.js';

const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer-top">
          <div>
            <h3 className="footer-name">PRANAV BHAT</h3>
            <p className="footer-tagline">
              Building software, exploring AI and creating solutions that make a
              difference.
            </p>
            <div className="footer-social">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label={`GitHub: ${profile.githubLabel}`}
              >
                <Github size={19} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="social-btn"
                aria-label={`Email: ${profile.email}`}
              >
                <Mail size={19} aria-hidden="true" />
              </a>
              {/* LinkedIn placeholder — activate when URL is added in profile.js */}
              {profile.linkedin ? (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-btn"
                  aria-label="LinkedIn profile"
                >
                  <Linkedin size={19} aria-hidden="true" />
                </a>
              ) : (
                <span
                  className="social-btn"
                  style={{ opacity: 0.35, cursor: 'default' }}
                  title="LinkedIn coming soon"
                  aria-label="LinkedIn profile coming soon"
                >
                  <Linkedin size={19} aria-hidden="true" />
                </span>
              )}
            </div>
          </div>

          <nav aria-label="Footer">
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-nav" role="list">
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      go(n.id);
                    }}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-contact" role="list">
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>{profile.location}</span>
              </li>
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="footer-sep" />

        <div className="footer-bottom">
          <p>© 2026 Pranav Bhat. All Rights Reserved.</p>
          <p>Designed &amp; Developed by Pranav Bhat.</p>
        </div>
      </div>
    </footer>
  );
}
