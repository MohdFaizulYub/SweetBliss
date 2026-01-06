
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import WhyUs from './components/WhyUs';
import HowToOrder from './components/HowToOrder';
import OurStory from './components/OurStory';
import MenuPage from './components/MenuPage';
import CartSidebar from './components/CartSidebar';
import { COLORS } from './constants';
import { CartProvider } from './context/CartContext';

export type ViewType = 'home' | 'story' | 'menu';

const AppContent: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('home');

  const scrollToSection = useCallback((sectionId: string) => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [activeView]);

  const navigateTo = useCallback((target: ViewType | string) => {
    if (target === 'story') {
      setActiveView('story');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'menu') {
      setActiveView('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (target === 'home') {
      setActiveView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(target);
    }
  }, [scrollToSection]);

  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash;
      if (hash === '#story') setActiveView('story');
      else if (hash === '#menu') setActiveView('menu');
      else setActiveView('home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderContent = () => {
    if (activeView === 'story') {
      return <OurStory onNavigate={navigateTo} />;
    }
    
    if (activeView === 'menu') {
      return <MenuPage onNavigate={navigateTo} />;
    }

    return (
      <main className="relative">
        <Hero onNavigate={navigateTo} />
        <Menu />
        <WhyUs />
        <HowToOrder />
        
        <section id="contact" className="py-24 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="font-heading text-4xl md:text-6xl uppercase tracking-tighter mb-8" style={{ color: COLORS.primary }}>
              Visit Our Boutique
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-4" style={{ color: COLORS.accent }}>Location</h4>
                <p className="opacity-70 italic">123 Patisserie Ave,<br/>Sweet District, Kuala Lumpur</p>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-4" style={{ color: COLORS.accent }}>Hours</h4>
                <p className="opacity-70 italic">Mon - Sat: 10am - 10pm<br/>Sun: 10am - 12pm</p>
              </div>
              <div>
                <h4 className="font-bold uppercase tracking-widest text-sm mb-4" style={{ color: COLORS.accent }}>Contact</h4>
                <p className="opacity-70 italic">hello@sweetbliss.com<br/>+1 (555) 123-4567</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
  };

  return (
    <div className="relative min-h-screen selection:bg-[#472417] selection:text-white bg-[#F3EBD4]">
      <Navbar onNavigate={navigateTo} activeView={activeView} />
      <CartSidebar />

      <div className="transition-opacity duration-500">
        {renderContent()}
      </div>

      <footer className="py-12 flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-12 text-[10px] font-bold uppercase tracking-[0.2em] text-[#472417] opacity-60">
        <div>Established 2026</div>
        <div className="hidden md:block w-2 h-2 rounded-full bg-[#EBB442]"></div>
        <div>Hand-Crafted Daily</div>
        <div className="hidden md:block w-2 h-2 rounded-full bg-[#EBB442]"></div>
        <div>Natural Ingredients</div>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;