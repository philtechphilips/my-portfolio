import { TEAMS, TOOLS } from '@/app/data/portfolio';
import LiveSection from './LiveSection';
import Marquee from './Marquee';

export default function Teams() {
  return (
    <LiveSection className="pf-teams pf-dark" aria-label="Teams and tools">
      <Marquee items={TEAMS} duration={34} gap={88} />
      <Marquee items={TOOLS} duration={50} gap={88} reverse className="is-faint" />
    </LiveSection>
  );
}
