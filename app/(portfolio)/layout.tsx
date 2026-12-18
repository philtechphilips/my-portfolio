import localFont from 'next/font/local';
import { RouteWatcher } from '@/components/portfolio/DissolveLink';
import '@/components/portfolio/portfolio.css';

const urbanist = localFont({
  src: '../../public/fonts/Urbanist-latin.woff2',
  weight: '300 400',
  variable: '--font-urbanist',
});

const geistMono = localFont({
  src: '../../public/fonts/GeistMono-latin.woff2',
  weight: '400',
  variable: '--font-geist-mono',
  preload: false,
});

// Urbanist has no π, so the mark's name in the case study borrows this one glyph.
const pi = localFont({
  src: '../../public/fonts/NotoSans-pi.woff2',
  weight: '300',
  variable: '--font-pi',
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: 'unicode-range', value: 'U+3C0' }],
});

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`pf ${urbanist.variable} ${geistMono.variable} ${pi.variable}`}>
      <RouteWatcher />
      {children}
    </div>
  );
}
