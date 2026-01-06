
import React, { useRef } from 'react';
import { MENU_ITEMS, COLORS } from '../constants';
import { useCart } from '../context/CartContext';

const Menu: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollAmount = clientWidth; 
      const scrollTo = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      scrollContainerRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="menu" className="py-24 bg-[#F3EBD4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="text-center md:text-left">
            <h2 className="font-heading text-5xl md:text-7xl uppercase tracking-tighter mb-4" style={{ color: COLORS.primary }}>
              Signature<br/>Creations
            </h2>
            <div className="w-24 h-2 rounded-full mb-6 mx-auto md:mx-0" style={{ backgroundColor: COLORS.accent }}></div>
            <p className="max-w-xl text-lg opacity-80" style={{ color: COLORS.primary }}>
              Discover our curated selection of hand-crafted delicacies, balanced to perfection with the finest ingredients.
            </p>
          </div>

          <div className="hidden md:flex space-x-4 mt-8 md:mt-0">
            <button onClick={() => scroll('left')} className="p-4 rounded-full border-2 transition-all hover:bg-[#472417] hover:text-white" style={{ borderColor: COLORS.primary, color: COLORS.primary }} aria-label="Scroll Left">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button onClick={() => scroll('right')} className="p-4 rounded-full border-2 transition-all hover:bg-[#472417] hover:text-white" style={{ borderColor: COLORS.primary, color: COLORS.primary }} aria-label="Scroll Right">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        <div className="relative">
          <div ref={scrollContainerRef} className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-10 pb-12 transition-all" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; }`}</style>
            
            {MENU_ITEMS.map((item) => (
              <div key={item.id} className="flex-none w-[85%] md:w-[calc(50%-1.25rem)] lg:w-[calc(33.333%-1.66rem)] snap-start group bg-white/40 backdrop-blur-sm rounded-3xl p-6 transition-all duration-500 hover:bg-white hover:-translate-y-2 hover:shadow-2xl flex flex-col h-full border border-white/20">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black tracking-widest shadow-lg transform transition-transform group-hover:scale-110" style={{ color: COLORS.primary }}>
                    {item.price}
                  </div>
                </div>
                
                <div className="mb-3">
                  <h3 className="font-heading text-2xl uppercase tracking-tighter" style={{ color: COLORS.primary }}>{item.name}</h3>
                </div>
                
                <p className="text-sm opacity-60 leading-relaxed mb-8 flex-grow italic" style={{ color: COLORS.primary }}>
                  {item.description}
                </p>
                
                <button 
                  onClick={() => addToCart(item)}
                  className="w-full py-4 rounded-2xl border-2 font-bold uppercase text-[10px] tracking-[0.25em] transition-all flex items-center justify-center space-x-2 hover:bg-[#472417] hover:!text-white group/btn relative overflow-hidden"
                  style={{ borderColor: COLORS.primary, color: COLORS.primary }}
                >
                  <span className="relative z-10">Add to Cart</span>
                  <div className="absolute inset-0 bg-current opacity-0 group-hover/btn:opacity-5 transition-opacity"></div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;