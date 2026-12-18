import Image from 'next/image';
import LiveSection from './LiveSection';
import { Grain } from './primitives';

const layer = { alt: '', width: 1600, height: 1600, sizes: '(max-height: 900px) 900px, 1080px', quality: 90 } as const;

export default function Hero() {
  return (
    <LiveSection id="top" className="pf-hero pf-dark">
      <div aria-hidden className="pf-hero-glow" />
      <div className="pf-portrait" role="img" aria-label="Pixel portrait of Pelumi Isola">
        <Image {...layer} className="pf-portrait-coarse" src="/images/portfolio/portrait-coarse.png" loading="eager" fetchPriority="high" />
        <div className="pf-portrait-fine">
          <Image {...layer} className="is-a pf-loop" src="/images/portfolio/portrait-fine-a.png" loading="eager" />
          <Image {...layer} className="is-b pf-loop" src="/images/portfolio/portrait-fine-b.png" loading="eager" />
        </div>
      </div>
      <div aria-hidden className="pf-hero-fade is-bottom" />
      <div aria-hidden className="pf-hero-fade is-left" />
      <Grain />
      <div className="pf-shell pf-hero-content">
        <h1>
          <span className="pf-hero-lead">
            End-to-end engineering
            <span aria-hidden className="pf-accent pf-loop" />
          </span>
          <br />
          <span className="pf-dim">
            from the first pixel
            <br />
            to production
          </span>
        </h1>
        <p className="pf-status">
          <span aria-hidden className="pf-status-dot">
            <span className="pf-loop" />
          </span>
          Available for remote roles
        </p>
        <div aria-hidden className="pf-hero-rule" />
      </div>
    </LiveSection>
  );
}
