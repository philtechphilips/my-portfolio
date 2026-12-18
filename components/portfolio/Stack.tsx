import type { CSSProperties } from 'react';
import { STAGES } from '@/app/data/portfolio';
import LiveSection from './LiveSection';
import Marquee from './Marquee';
import Rows from './Rows';
import { Arrow, Grain } from './primitives';

export default function Stack() {
  return (
    <LiveSection id="stack" className="pf-stack pf-dark">
      <Grain />
      <h2 className="pf-sr-only">The stack</h2>
      <div aria-hidden>
        <Marquee items={[['The stack', 865]]} separator={<i />} duration={30} gap={70} className="pf-giant" />
      </div>
      <Rows
        className="pf-stages"
        resting={1}
        rows={STAGES.map(({ name, width, count, tools }) => ({
          key: name,
          content: (
            <>
              <h3 style={{ '--w': width } as CSSProperties}>
                {name}
                <sup>{count}</sup>
              </h3>
              <p>{tools}</p>
              <Arrow size={15.43} />
            </>
          ),
        }))}
      />
    </LiveSection>
  );
}
