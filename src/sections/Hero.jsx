import { motion } from 'framer-motion';
import { Download, ArrowRight, MapPin, Briefcase } from 'lucide-react';
import useTypewriter from '../hooks/useTypewriter.js';
import useProfileImage from '../hooks/useProfileImage.js';
import { profile } from '../data/profile.js';
import SocialIcons from '../components/SocialIcons.jsx';

export default function Hero() {
  const typed = useTypewriter(profile.heroRoles);
  const { src: photoSrc, isPlaceholder } = useProfileImage(
    profile.photo,
    profile.photoPlaceholder
  );

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="glow" style={{ top: -180, right: -120, width: 480, height: 480 }} />
      <div className="glow" style={{ bottom: -220, left: -160, width: 420, height: 420 }} />

      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.p
            className="hero-hello"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="hello-wave" aria-hidden="true">&lt;/&gt;</span>
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            className="hero-name"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            PRANAV <span className="hero-name-accent">BHAT</span>
          </motion.h1>

          <motion.p
            className="hero-typed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="typed-label">I am a</span>{' '}
            <span className="typed-word">{typed}</span>
            <span className="caret" aria-hidden="true">|</span>
            <span className="sr-only">
              Roles: {profile.heroRoles.join(', ')}
            </span>
          </motion.p>

          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.36 }}
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            className="hero-role"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.42 }}
          >
            {profile.role}
          </motion.p>

          <motion.div
            className="hero-meta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <span>
              <MapPin size={14} aria-hidden="true" /> {profile.location}
            </span>
            {profile.openToInternships && (
              <span className="availability-pill">
                <Briefcase size={13} aria-hidden="true" /> Available for internships
              </span>
            )}
          </motion.div>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
          >
            <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
              View My Projects <ArrowRight size={16} aria-hidden="true" />
            </button>
            <a href={profile.resume} className="btn btn-outline" download>
              <Download size={16} aria-hidden="true" /> Download Resume
            </a>
            <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
              Contact Me
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
          >
            <SocialIcons />
          </motion.div>
        </div>

        <motion.div
          className="hero-photo-wrap"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero-photo-ring" aria-hidden="true" />
          <img
            src={photoSrc}
            alt={
              isPlaceholder
                ? 'Profile photo placeholder — replace with a professional photograph of Pranav Bhat'
                : 'Professional portrait of Pranav Bhat'
            }
            className="hero-photo"
            width={400}
            height={400}
          />
          {isPlaceholder && (
            <p className="photo-note">
              Upload your professional photograph as{' '}
              <code>public/images/profile.jpg</code> to replace this placeholder.
            </p>
          )}
          <div className="hero-photo-chip card">
            <span className="chip-title">B.E. CSE</span>
            <span className="chip-sub">VTU · 2025–2029</span>
          </div>
        </motion.div>
      </div>

      <button
        className="scroll-hint"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to About section"
      >
        <span className="mouse" aria-hidden="true" />
        Scroll
      </button>
    </section>
  );
}
