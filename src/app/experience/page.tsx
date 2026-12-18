'use client';

import Navbar from '../../components/Navbar';
import Experience from '../../components/Experience';
import Footer from '../../components/Footer';
import BackToTop from '../../components/BackToTop';

export default function ExperiencePage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Experience />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
