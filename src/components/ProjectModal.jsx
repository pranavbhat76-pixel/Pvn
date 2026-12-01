import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Github, ExternalLink } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close project details">
          <X size={18} aria-hidden="true" />
        </button>
        <div className="modal-body">
          <span className="modal-category">
            PROJECT {project.number} — {project.category}
          </span>
          <h3>{project.title}</h3>

          <h4>Overview</h4>
          <p>{project.overview}</p>

          <h4>The Problem</h4>
          <p>{project.problem}</p>

          {project.architecture && (
            <>
              <h4>Architecture &amp; Workflow</h4>
              <ul>
                {project.architecture.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </>
          )}

          {project.features && (
            <>
              <h4>Key Features</h4>
              <ul>
                {project.features.map((f, i) => (
                  <li key={i}>{f}</li>
                ))}
              </ul>
            </>
          )}

          {project.security && (
            <>
              <h4>Security Features</h4>
              <ul>
                {project.security.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </>
          )}

          <h4>Technologies</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {project.tech.map((t) => (
              <span key={t} className="badge">
                {t}
              </span>
            ))}
          </div>

          {project.screenshots?.length > 0 && (
            <>
              <h4>Screenshots</h4>
              <div className="modal-screens">
                {project.screenshots.map((s, i) => (
                  <img
                    key={i}
                    src={s}
                    alt={`${project.title} screenshot ${i + 1}`}
                    loading="lazy"
                  />
                ))}
              </div>
            </>
          )}

          <div className="modal-actions">
            {project.github ? (
              <a
                className="btn btn-outline"
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={16} aria-hidden="true" /> View Code
              </a>
            ) : (
              <span className="disabled-note">
                GitHub repository link coming soon.
              </span>
            )}
            {project.demo && (
              <a
                className="btn btn-primary"
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                <ExternalLink size={16} aria-hidden="true" /> Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
