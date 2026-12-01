import { Mail, Github, Linkedin, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import Reveal from '../components/Reveal.jsx';
import ContactForm from '../components/ContactForm.jsx';
import SocialIcons from '../components/SocialIcons.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <section id="contact" aria-label="Contact">
      <div className="glow" style={{ top: 60, right: -140, width: 380, height: 380 }} />
      <div className="container">
        <SectionHeading
          label="06 · Contact"
          title="Let's Build Something Meaningful."
          intro="I'm always interested in exploring new technologies, collaborating on innovative projects and connecting with people in the software development community."
        />
        <div className="contact-grid">
          <Reveal className="contact-details">
            <a className="contact-item card" href={`mailto:${profile.email}`}>
              <span className="icon"><Mail size={19} aria-hidden="true" /></span>
              <span>
                <span className="label">Email</span>
                {profile.email}
              </span>
            </a>
            <a
              className="contact-item card"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="icon"><Github size={19} aria-hidden="true" /></span>
              <span>
                <span className="label">GitHub</span>
                {profile.githubLabel}
              </span>
            </a>
            {profile.linkedin ? (
              <a
                className="contact-item card"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="icon"><Linkedin size={19} aria-hidden="true" /></span>
                <span>
                  <span className="label">LinkedIn</span>
                  Connect with me
                </span>
              </a>
            ) : (
              <div className="contact-item card">
                <span className="icon"><Linkedin size={19} aria-hidden="true" /></span>
                <span>
                  <span className="label">LinkedIn</span>
                  Coming soon
                </span>
              </div>
            )}
            <div className="contact-item card">
              <span className="icon"><MapPin size={19} aria-hidden="true" /></span>
              <span>
                <span className="label">Location</span>
                {profile.location}
              </span>
            </div>
            <SocialIcons />
          </Reveal>
          <Reveal delay={0.15}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
