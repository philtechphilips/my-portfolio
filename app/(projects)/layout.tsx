import type { Metadata } from 'next';
import '../globals.css';
import 'remixicon/fonts/remixicon.css';
import 'aos/dist/aos.css';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import AmbientSpotlight from '@/components/ui/AmbientSpotlight';
import { ThemeProvider } from '@/contexts/ThemeContext';

/** Kept for old links, but out of search: the home page and case studies replace them. */
export const metadata: Metadata = { robots: { index: false, follow: true } };

/** The older project pages keep their original look, separate from the home page. */
export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="font-body relative">
      <ThemeProvider>
        <AmbientSpotlight />
        <Navbar />
        {/* Sections manage their own top clearance so full-bleed grounds
            can run under the fixed navbar. */}
        <main>{children}</main>
        <Footer />
      </ThemeProvider>
    </div>
  );
}
