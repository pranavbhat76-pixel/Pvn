import { useEffect, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import '../styles/navbar.css';
import useScrollSpy from '../hooks/useScrollSpy.js';
import { profile } from '../data/profile.js';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

const SECTION_IDS = LINKS.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => (document.body.style.overflow = '');
  }, [open]);

  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`nav ${scrolled ? 'nav-scrolled' : ''}`}
      role="banner"
    >
      <nav className="container nav-inner" aria-label="Primary">
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault();
            go('home');
          }}
          aria-label="Pranav Bhat — home"
        >
          <span className="nav-logo-mark">{profile.initials}</span>
          <span className="nav-logo-text">
            Pranav<span className="accent-dot">.</span>Bhat
          </span>
        </a>

        <ul className="nav-links" role="list">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className={`nav-link ${active === l.id ? 'active' : ''}`}
                aria-current={active === l.id ? 'true' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={profile.resume} className="btn btn-primary nav-cta" download>
          <Download size={16} aria-hidden="true" />
          Resume
        </a>

        <button
          className="nav-burger"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div className={`nav-drawer ${open ? 'open' : ''}`} aria-hidden={!open}>
        <ul role="list">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  go(l.id);
                }}
                className={`nav-drawer-link ${active === l.id ? 'active' : ''}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} className="btn btn-primary" download>
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
