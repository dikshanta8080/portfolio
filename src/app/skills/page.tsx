'use client';

import Navbar from '../../components/Navbar';
import Skills from '../../components/Skills';
import Footer from '../../components/Footer';
import BackToTop from '../../components/BackToTop';

export default function SkillsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <Skills />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
