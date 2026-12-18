'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, type ComponentProps, type MouseEvent } from 'react';
import { arrive, dissolve, visit } from './transition';

const opensElsewhere = (e: MouseEvent) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

/** Sits in the layout and reports every route change. */
export function RouteWatcher() {
  const path = usePathname();
  useEffect(() => arrive(path), [path]);
  useEffect(() => {
    const back = () => {
      if (visit.path === '/') visit.y = window.scrollY;
      visit.returning = true;
    };
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);
  return null;
}

export default function DissolveLink({ href, ...rest }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) {
  const router = useRouter();
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (opensElsewhere(e)) return;
    e.preventDefault();
    if (visit.path === '/') visit.y = window.scrollY;
    dissolve(() => router.push(href));
  };
  return <Link href={href} onClick={handleClick} {...rest} />;
}

/** Returns to the exact spot on the home page the visitor came from. */
export function BackToWork({ className }: { className?: string }) {
  const router = useRouter();
  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (opensElsewhere(e)) return;
    e.preventDefault();
    dissolve(() => (visit.from === '/' ? router.back() : router.push('/#work')));
  };
  return (
    <Link href="/#work" className={className} onClick={handleClick}>
      ←&nbsp; All work
    </Link>
  );
}
