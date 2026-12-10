import React, { useEffect } from 'react';
import PageTransition from '../components/layout/PageTransition';
import Header from '../components/layout/Header';
import HeroSection from '../components/sections/HeroSection';
import FilmSection from '../components/sections/FilmSection';
import ProblemSection from '../components/sections/ProblemSection';
import ConversationStory from '../components/sections/ConversationStory';
import ModulesSection from '../components/sections/ModulesSection';
import WorkflowBuilderSection from '../components/sections/WorkflowBuilderSection';
import HelpLevelDemo from '../components/sections/HelpLevelDemo';
import TeacherEvidenceSection from '../components/sections/TeacherEvidenceSection';
import HomeWalkthroughCta from '../components/sections/HomeWalkthroughCta';
import StudyModeComparison from '../components/sections/StudyModeComparison';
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
      {/* Arc: promise, the problem, the answer in a minute (film), show it turn by turn (Jordan's story), try it, what
          the teacher sees, the ask, what a school gets, trust, pricing, objections */}
      <HeroSection />
      <ProblemSection />
      <FilmSection film={films.overview} className="bg-white border-t border-gray-100" />
      <ModulesSection />
      <WorkflowBuilderSection />
      <ConversationStory />
      <HelpLevelDemo />
      <TeacherEvidenceSection />
      <HomeWalkthroughCta />
      <StudyModeComparison />
      <TrustSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
    </PageTransition>
  );
};

export default Index;
