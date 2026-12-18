import About from '@/components/portfolio/About';
import Contact from '@/components/portfolio/Contact';
import Credentials from '@/components/portfolio/Credentials';
import DevOps from '@/components/portfolio/DevOps';
import Experience from '@/components/portfolio/Experience';
import Hero from '@/components/portfolio/Hero';
import Loader from '@/components/portfolio/Loader';
import Nav from '@/components/portfolio/Nav';
import Reveals from '@/components/portfolio/Reveals';
import Stack from '@/components/portfolio/Stack';
import Teams from '@/components/portfolio/Teams';
import Testimonials from '@/components/portfolio/Testimonials';
import Wall from '@/components/portfolio/Wall';
import Work from '@/components/portfolio/Work';

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <Reveals />
      <main>
        <Hero />
        <Wall />
        <Teams />
        <About />
        <Work />
        <Testimonials />
        <Credentials />
        <Stack />
        <DevOps />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
