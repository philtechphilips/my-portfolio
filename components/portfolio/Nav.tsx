'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState, type CSSProperties } from 'react';
import { SECTIONS } from '@/app/data/portfolio';
import JumpLink from './JumpLink';
import { Grain, Logo } from './primitives';

const LINKS = [...SECTIONS, { id: 'contact', label: 'Contact', width: 50 }];

export default function Nav() {
  const home = usePathname() === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    const wide = window.matchMedia('(min-width: 901px)');
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`pf-nav${home ? '' : ' is-still'}`} data-solid={!home || scrolled || open} data-menu={open ? 'open' : 'closed'}>
      <div aria-hidden className="pf-menu-scrim" onClick={close} />
      <div className="pf-nav-ground">
        <Grain />
      </div>
      <nav className="pf-nav-row" aria-label="Main">
        <JumpLink to="top" className="pf-brand" onClick={close}>
          <Logo />
          <span>Pelumi Isola</span>
        </JumpLink>
        <div className="pf-nav-links">
          {LINKS.map(({ id, label, width }) => (
            <JumpLink key={id} to={id} className="pf-link" style={{ minWidth: width }}>
              {label}
            </JumpLink>
          ))}
        </div>
        <div className="pf-nav-end">
          <button
            type="button"
            className="pf-pill is-outline pf-menu-button"
            aria-expanded={open}
            aria-controls="pf-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
          <JumpLink to="contact" className="pf-pill pf-nav-cta" onClick={close}>
            Let’s talk
          </JumpLink>
        </div>
      </nav>
      <div id="pf-menu" className="pf-menu">
        <Grain />
        {LINKS.map(({ id, label }, i) => (
          <JumpLink key={id} to={id} style={{ '--i': i } as CSSProperties} onClick={close}>
            {label}
          </JumpLink>
        ))}
      </div>
    </header>
  );
}
