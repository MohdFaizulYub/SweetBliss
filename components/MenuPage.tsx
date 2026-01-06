
import React, { useState } from 'react';
import { MENU_ITEMS, COLORS } from '../constants';
import { ViewType } from '../App';
import { useCart } from '../context/CartContext';

interface MenuPageProps {
  onNavigate: (target: string | ViewType) => void;
}

const MenuPage: React.FC<MenuPageProps> = ({ onNavigate }) => {
  const { addToCart } = useCart();
  const categories = ['All', 'Cakes', 'Pastries', 'Macarons', 'Beverages'];
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredItems = activeCategory === 'All' 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="pt-32 pb-24 bg-[#F3EBD4] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.5em] opacity-50 block mb-4" style={{ color: COLORS.primary }}>The Collection</span>
          <h1 className="font-heading text-5xl md:text-8xl uppercase tracking-tighter leading-tight" style={{ color: COLORS.primary }}>
            Sweet<br/>Portfolios
          </h1>
          <div className="w-24 h-1.5 rounded-full mx-auto mt-8" style={{ backgroundColor: COLORS.accent }}></div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all border-2 ${
                activeCategory === cat 
                ? 'bg-[#472417] text-white border-[#472417] shadow-xl scale-110' 
                : 'bg-white/30 text-[#472417] border-white/50 hover:bg-white/50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white/40 backdrop-blur-md rounded-[2.5rem] overflow-hidden border border-white/30 shadow-xl transition-all hover:shadow-2xl hover:bg-white hover:-translate-y-2 group"
            >
              <div className="aspect-[4/3] overflow-hidden relative">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 bg-[#EBB442] px-4 py-1 rounded-full text-[10px] font-black tracking-widest shadow-lg z-10">
                  {item.price}
                </div>
                {activeCategory === 'All' && (
                  <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest text-[#472417]">
                    {item.category}
                  </div>
                )}
              </div>
              <div className="p-8">
                <h3 className="font-heading text-2xl uppercase tracking-tight mb-3" style={{ color: COLORS.primary }}>{item.name}</h3>
                <p className="text-sm opacity-60 leading-relaxed italic mb-8" style={{ color: COLORS.primary }}>{item.description}</p>
                <button 
                  onClick={() => addToCart(item)}
                  className="w-full py-4 rounded-2xl border-2 font-bold uppercase text-[10px] tracking-[0.2em] transition-all flex items-center justify-center space-x-2 hover:bg-[#472417] hover:!text-white"
                  style={{ borderColor: COLORS.primary, color: COLORS.primary }}
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
            <button 
              onClick={() => onNavigate('home')}
              className="group flex items-center justify-center space-x-3 mx-auto opacity-50 hover:opacity-100 transition-opacity"
            >
                <svg className="w-5 h-5 group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span className="text-xs font-bold uppercase tracking-widest">Return Home</span>
            </button>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;