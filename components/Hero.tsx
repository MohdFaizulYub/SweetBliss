
import React from 'react';
import { COLORS, FLOATING_TAGS } from '../constants';
import { ViewType } from '../App';

interface HeroProps {
  onNavigate: (target: string | ViewType) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="top" className="relative min-h-screen pt-20 flex flex-col items-center justify-center overflow-hidden scroll-mt-0">
      {/* Background Decorative Element (Circles) */}
      {FLOATING_TAGS.map((tag, idx) => (
        <div
          key={idx}
          className={`absolute flex items-center justify-center rounded-full w-24 h-24 md:w-32 md:h-32 text-center p-4 font-heading text-sm md:text-base leading-tight floating z-10 ${tag.className}`}
          style={{ backgroundColor: tag.color, color: COLORS.primary }}
        >
          {tag.text}
        </div>
      ))}

      {/* Main Content Area */}
      <div className="relative z-20 w-full px-6 flex flex-col items-center text-center select-none">
        
        {/* Big Text Headline - The Centerpiece */}
        <h1 
          className="font-heading text-6xl md:text-[10rem] lg:text-[13rem] leading-[0.8] tracking-tighter uppercase mb-8 relative z-10 mix-blend-multiply"
          style={{ color: COLORS.primary }}
        >
          PURE<br/>INDULGENCE
        </h1>

        <div className="max-w-xl flex flex-col items-center relative z-20 mt-4">
          <p className="text-sm md:text-lg mb-10 leading-relaxed font-semibold bg-[#F3EBD4]/40 backdrop-blur-md px-6 py-3 rounded-full border border-white/20" style={{ color: COLORS.primary }}>
            Crafted with passion, served with elegance. Experience the finest gourmet desserts made from locally sourced ingredients.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            <button 
              onClick={() => onNavigate('menu')}
              className="px-12 py-5 rounded-full text-white font-bold uppercase text-xs tracking-[0.3em] transition-all hover:scale-105 active:scale-95 shadow-2xl hover:brightness-110"
              style={{ backgroundColor: COLORS.primary }}
            >
              Discover Treats
            </button>
            <button 
              onClick={() => onNavigate('story')}
              className="px-12 py-5 rounded-full font-bold uppercase text-xs tracking-[0.3em] transition-all hover:bg-white border-2 active:scale-95 shadow-lg"
              style={{ borderColor: COLORS.primary, color: COLORS.primary }}
            >
              Our Story
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Subtle Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/5 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Hero;
