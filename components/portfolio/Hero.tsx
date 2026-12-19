import LiveSection from './LiveSection';
import Portrait from './Portrait';
import { Grain } from './primitives';

export default function Hero() {
  return (
    <LiveSection id="top" className="pf-hero pf-dark">
      <div className="pf-hero-depth">
        <div aria-hidden className="pf-hero-glow" />
        <Portrait />
      </div>
      <div aria-hidden className="pf-hero-fade is-bottom" />
      <div aria-hidden className="pf-hero-fade is-left" />
      <Grain />
      <div className="pf-shell pf-hero-content">
        <h1>
          <span className="pf-sr-only">Pelumi Isola, full-stack and DevOps engineer: </span>
          <span className="pf-hero-lead">
            End-to-end engineering
            <span aria-hidden className="pf-accent pf-loop" />
          </span>{' '}
          <br />
          <span className="pf-dim">
            from the first pixel{' '}
            <br />
            to production
          </span>
        </h1>
        <p className="pf-status">
          <span aria-hidden className="pf-status-dot">
            <span className="pf-loop" />
          </span>
          Available for new roles
        </p>
        <div aria-hidden className="pf-hero-rule" />
      </div>
    </LiveSection>
  );
}
