'use client';

import Navbar from '../../components/Navbar';
import Projects from '../../components/Projects';
import Footer from '../../components/Footer';
import BackToTop from '../../components/BackToTop';

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Projects />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
