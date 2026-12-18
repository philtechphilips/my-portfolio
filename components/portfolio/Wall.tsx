import Image from 'next/image';
import { WALL } from '@/app/data/portfolio';
import LiveSection from './LiveSection';
import { Grain } from './primitives';

const COPIES = [0, 1, 2];

export default function Wall() {
  return (
    <LiveSection className="pf-wall pf-dark" aria-label="Screens from shipped projects">
      <div className="pf-wall-grid">
        {WALL.map((column, i) => (
          <div key={i} className={`pf-wall-column pf-loop is-${i + 1}`}>
            {COPIES.flatMap((copy) =>
              column.map(({ name, src }) => (
                <Image
                  key={`${copy}-${name}`}
                  src={src}
                  alt={copy === 0 ? name : ''}
                  width={1920}
                  height={1200}
                  sizes="(max-width: 700px) 50vw, 34vw"
                  loading="eager"
                  fetchPriority="low"
                />
              )),
            )}
          </div>
        ))}
      </div>
      <div aria-hidden className="pf-wall-dim" />
      <Grain />
    </LiveSection>
  );
}
