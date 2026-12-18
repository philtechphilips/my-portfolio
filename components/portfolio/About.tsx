import JumpLink from './JumpLink';
import LiveSection from './LiveSection';
import { Eyebrow, Grain } from './primitives';

export default function About() {
  return (
    <LiveSection id="about" className="pf-about pf-dark">
      <div aria-hidden className="pf-waves">
        <div className="pf-hill pf-wave is-1 pf-loop" />
        <div className="pf-hill pf-wave is-2 pf-loop" />
        <div className="pf-hill pf-wave is-3 pf-loop" />
      </div>
      <Grain />
      <div className="pf-about-content">
        <Eyebrow>ABOUT</Eyebrow>
        {/* The splits fall mid-word on purpose: they are the design's reveal steps. */}
        <p className="pf-statement">
          <span className="pf-loop is-1">I turn ideas into products people ac</span>
          <span className="pf-loop is-2">tually use: designed, built, dep</span>
          <span className="pf-loop is-3">loyed and kept running by one engineer.</span>
        </p>
        <JumpLink to="contact" className="pf-pill" style={{ minWidth: 123 }}>
          Get in touch
        </JumpLink>
      </div>
    </LiveSection>
  );
}
