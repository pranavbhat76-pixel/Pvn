import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';

/**
 * GitHub / LinkedIn / Email icon row.
 * LinkedIn is rendered only when a URL is configured in src/data/profile.js.
 */
export default function SocialIcons({ includeEmail = true, size = 19 }) {
  return (
    <div className="social-row">
      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="social-btn"
        aria-label={`GitHub: ${profile.githubLabel}`}
      >
        <Github size={size} aria-hidden="true" />
      </a>
      {profile.linkedin && (
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn"
          aria-label="LinkedIn profile"
        >
          <Linkedin size={size} aria-hidden="true" />
        </a>
      )}
      {includeEmail && (
        <a
          href={`mailto:${profile.email}`}
          className="social-btn"
          aria-label={`Email: ${profile.email}`}
        >
          <Mail size={size} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}
