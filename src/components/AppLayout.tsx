import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { useIsMobile } from '@/hooks/use-mobile';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import CategoryGrid from './CategoryGrid';
import KnowledgeBase from './KnowledgeBase';
import FAQSection from './FAQSection';
import ContactForm from './ContactForm';
import SystemStatus from './SystemStatus';
import Footer from './Footer';
import LiveChat from './LiveChat';

const AppLayout: React.FC = () => {
  const { sidebarOpen, toggleSidebar } = useAppContext();
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <HeroSection />
        <CategoryGrid />
        <KnowledgeBase />
        <FAQSection />
        <SystemStatus />
        <ContactForm />
      </main>
      <Footer />
      <LiveChat />
    </div>
  );
};

export default AppLayout;
