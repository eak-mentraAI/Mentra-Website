import React, { useEffect } from 'react';
import PageTransition from '../components/layout/PageTransition';
import Header from '../components/layout/Header';
import HeroSection from '../components/sections/HeroSection';
import FilmSection from '../components/sections/FilmSection';
import ProblemSection from '../components/sections/ProblemSection';
import TeachersInChargeSection from '../components/sections/TeachersInChargeSection';
import ModulesSection from '../components/sections/ModulesSection';
import PricingSection from '../components/sections/PricingSection';
import TrustSection from '../components/sections/TrustSection';
import FAQSection from '../components/sections/FAQSection';
import Footer from '../components/layout/Footer';
import { films } from '@/data/films';

const Index = () => {
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, []);

  return (
    <PageTransition>
    <div className="min-h-screen font-rounded">
      <Header />
      {/* Layer 1 of 3: each section makes one point, once, and links to the page that goes deeper.
          Promise, the problem, the answer in a minute (film), teachers stay in charge, more than a chatbot (modules
          by kind, each with its film), trust (student data), pricing with the ask, objections. Depth lives on /platform (Jordan's
          conversation turn by turn, the product screens, the Workflow Builder run), /teachers, /parents and /schools (the comparison with free
          AI tools, the pilot plan); the blog and legal pages are the third layer. */}
      <HeroSection />
      <ProblemSection />
      <FilmSection id="film" film={films.overview} className="bg-white border-t border-gray-100" />
      <TeachersInChargeSection />
      <ModulesSection />
      <TrustSection dataRowsOnly />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
    </PageTransition>
  );
};

export default Index;
