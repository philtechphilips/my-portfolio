import { EMAIL, SECTIONS, SOCIALS } from '@/app/data/portfolio';
import JumpLink from './JumpLink';
import LiveSection from './LiveSection';
import PixelMark from './PixelMark';
import { Grain, Logo } from './primitives';

export default function Contact() {
  return (
    <LiveSection id="contact" className="pf-contact pf-dark">
      <div aria-hidden className="pf-ember-field" />
      <div aria-hidden className="pf-hill pf-contact-hill" />
      <PixelMark />
      <div className="pf-call">
        <h2>
          <span className="pf-line">
            <span>Got a product</span>
          </span>{' '}
          <span className="pf-line">
            <span>to ship?</span>
          </span>
        </h2>
        <a className="pf-pill" href={`mailto:${EMAIL}`}>
          Write to me
        </a>
      </div>
      <footer className="pf-shell pf-footer">
        <div className="pf-footer-nav">
          <JumpLink to="top" className="pf-brand is-large">
            <Logo />
            <span>Pelumi Isola</span>
          </JumpLink>
          <nav aria-label="Footer">
            {SECTIONS.map(({ id, label, width }) => (
              <JumpLink key={id} to={id} className="pf-link" style={{ minWidth: width }}>
                {label}
              </JumpLink>
            ))}
            <JumpLink to="top" className="pf-link" style={{ minWidth: 70 }}>
              Back to top
            </JumpLink>
          </nav>
          <a className="pf-pill" href={`mailto:${EMAIL}`}>
            Contact
          </a>
        </div>
        <div className="pf-footer-small">
          <small>© 2026 Pelumi Isola</small>
          <div>
            {SOCIALS.map(({ label, href, width }) => (
              <a key={label} className="pf-link" style={{ minWidth: width }} href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </div>
          <a className="pf-link" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
      </footer>
      <div aria-hidden className="pf-wordmark">PELUMI ISOLA</div>
      <Grain />
    </LiveSection>
  );
}
