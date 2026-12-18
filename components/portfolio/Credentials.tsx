import Image from 'next/image';
import { CERTIFICATIONS, EDUCATION } from '@/app/data/portfolio';
import LiveSection from './LiveSection';
import Marquee from './Marquee';
import { Arrow, Eyebrow, Grain, Heading } from './primitives';

const certCount = ['No', 'One', 'Two', 'Three', 'Four', 'Five'][CERTIFICATIONS.length];

export default function Credentials() {
  return (
    <LiveSection id="credentials" className="pf-credentials pf-light">
      <Grain multiply />
      <div aria-hidden>
        <Marquee items={[['Certifications', 1137], ['Education', 872]]} duration={38} gap={90} className="pf-giant" />
      </div>
      <div className="pf-shell">
        <header className="pf-split">
          <div>
            <Eyebrow>CREDENTIALS</Eyebrow>
            <Heading lead="Certified and" rest="still learning" />
          </div>
          <p className="pf-lead">{certCount} cloud certifications, two distinction diplomas and a degree under way.</p>
        </header>
        <ul className="pf-certs">
          {CERTIFICATIONS.map(({ name, issuer, badge, href }) => {
            const body = (
              <>
                <Image src={badge} alt="" width={72} height={72} quality={90} />
                <div>
                  <div>
                    <h3>{name}</h3>
                    <p>{issuer}</p>
                  </div>
                  <Arrow />
                </div>
              </>
            );
            return (
              <li key={name}>
                {href ? (
                  <a className="pf-card pf-cert" href={href} target="_blank" rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  <div className="pf-card pf-cert">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
        <ul className="pf-edus">
          {EDUCATION.map(({ name, tag, tagWidth, detail, current }) => (
            <li key={name} className="pf-card pf-edu">
              <div>
                <h3>{name}</h3>
                <span className={current ? 'is-current' : undefined} style={{ minWidth: tagWidth }}>
                  {tag}
                </span>
              </div>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </LiveSection>
  );
}
