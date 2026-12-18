import { ROLES } from '@/app/data/portfolio';
import CountUp from './CountUp';
import Rows from './Rows';
import { Eyebrow, Grain, Heading } from './primitives';

export default function Experience() {
  return (
    <section id="experience" className="pf-experience pf-dark">
      <Grain />
      <div className="pf-shell">
        <header className="pf-split">
          <div>
            <Eyebrow>EXPERIENCE</Eyebrow>
            <Heading lead="Six years," rest="five teams" />
          </div>
          <dl className="pf-stats">
            <div>
              <dt className="pf-eyebrow">SHIPPING SINCE</dt>
              <dd>
                <CountUp from={2008} to={2020} />
              </dd>
            </div>
            <div>
              <dt className="pf-eyebrow">PRODUCTS SHIPPED</dt>
              <dd>
                <CountUp from={0} to={12} />
              </dd>
            </div>
            <div>
              <dt className="pf-eyebrow">BASED IN</dt>
              <dd>
                <span aria-hidden className="pf-flag" />
                Lagos
              </dd>
            </div>
          </dl>
        </header>
        <Rows
          className="pf-roles"
          resting={1}
          rows={ROLES.map(({ company, desc, role, dates }) => ({
            key: company,
            content: (
              <>
                <h3>{company}</h3>
                <p className="pf-row-desc">{desc}</p>
                <p className="pf-row-meta">
                  <span>{role}</span>
                  <span>{dates}</span>
                </p>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}
