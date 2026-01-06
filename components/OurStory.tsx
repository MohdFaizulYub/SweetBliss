
import React from 'react';
import { COLORS } from '../constants';
import { ViewType } from '../App';

interface OurStoryProps {
  onNavigate: (target: string | ViewType) => void;
}

const OurStory: React.FC<OurStoryProps> = ({ onNavigate }) => {
  return (
    <div className="pt-32 pb-24 bg-[#F3EBD4] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="relative order-2 lg:order-1">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1481391243133-f96216dcb5d2?auto=format&fit=crop&q=80&w=1200" 
                alt="Our Bakery Heritage" 
                className="w-full h-[600px] object-cover"
              />
            </div>
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-[#EBB442] rounded-3xl -z-0 opacity-20 blur-2xl"></div>
          </div>
          
          <div className="order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-[0.5em] opacity-50 block mb-6" style={{ color: COLORS.primary }}>The Heritage</span>
            <h1 className="font-heading text-6xl md:text-8xl uppercase tracking-tighter leading-[0.8] mb-10" style={{ color: COLORS.primary }}>
              Born from<br/>Passion
            </h1>
            <p className="text-xl md:text-2xl leading-relaxed mb-8 font-light italic" style={{ color: COLORS.primary }}>
              "Sweet Bliss started in a small Gombakian-inspired kitchen with a single goal: to make people smile through the art of pastry."
            </p>
            <div className="w-20 h-1.5 rounded-full mb-10" style={{ backgroundColor: COLORS.accent }}></div>
            <p className="text-base md:text-lg opacity-70 leading-relaxed mb-8" style={{ color: COLORS.primary }}>
              What began as a personal hobby for our founder, Mohd Faizul, quickly blossomed into a mission to redefine gourmet desserts. Each recipe in our collection has been refined over a decade, balancing traditional Malaysian techniques with bold, contemporary flavors.
            </p>
          </div>
        </div>

        {/* Philosophy Grid */}
        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl mb-32 border border-[#472417]/5">
          <div className="text-center mb-20">
            <h2 className="font-heading text-4xl md:text-6xl uppercase tracking-tighter mb-4" style={{ color: COLORS.primary }}>
              Our Philosophy
            </h2>
            <div className="w-16 h-1 rounded-full mx-auto" style={{ backgroundColor: COLORS.accent }}></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#F3EBD4] rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: COLORS.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 21l-8-4.5v-9L12 3l8 4.5v9L12 21z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl uppercase mb-4" style={{ color: COLORS.primary }}>Purest Source</h3>
              <p className="text-sm opacity-60 leading-relaxed">We source our chocolate from Belgian masters and our fruits from local organic farms every morning.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#F3EBD4] rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: COLORS.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl uppercase mb-4" style={{ color: COLORS.primary }}>Crafted Joy</h3>
              <p className="text-sm opacity-60 leading-relaxed">Dessert is more than food; it's a moment of pause, a celebration, and a pure expression of happiness.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#F3EBD4] rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-sm">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: COLORS.primary }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <h3 className="font-heading text-xl uppercase mb-4" style={{ color: COLORS.primary }}>No Shortcuts</h3>
              <p className="text-sm opacity-60 leading-relaxed">We take the long way around. Slow-risen dough, hand-tempered chocolate, and patience in every batch.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.3em] opacity-40 mb-8" style={{ color: COLORS.primary }}>Enough Talk, Let's Taste</p>
          <button 
            onClick={() => onNavigate('menu')} 
            className="inline-block px-14 py-6 rounded-full text-white font-bold uppercase text-xs tracking-[0.4em] transition-all hover:scale-105 shadow-2xl hover:brightness-110"
            style={{ backgroundColor: COLORS.primary }}
          >
            Explore the Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
