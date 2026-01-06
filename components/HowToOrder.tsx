
import React from 'react';
import { COLORS } from '../constants';

const HowToOrder: React.FC = () => {
  return (
    <section id="how-to-order" className="py-24 bg-[#F3EBD4] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.4em] opacity-50 block mb-4" style={{ color: COLORS.primary }}>Seamless Experience</span>
          <h2 className="font-heading text-4xl md:text-6xl uppercase tracking-tighter" style={{ color: COLORS.primary }}>
            How to Order
          </h2>
          <div className="w-16 h-1 rounded-full mx-auto mt-6" style={{ backgroundColor: COLORS.accent }}></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          {/* Order Online Path */}
          <div className="bg-white/50 backdrop-blur-md rounded-[2.5rem] p-10 lg:p-14 border border-white/40 shadow-xl transition-all hover:shadow-2xl hover:bg-white/70 group">
            <div className="flex items-center space-x-4 mb-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#472417] text-white shadow-lg">
                <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 11-7.6-7.6 8.38 8.38 0 013.8.9L21 3l-1.5 5.5z" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-heading text-3xl uppercase tracking-tight" style={{ color: COLORS.primary }}>Order Online</h3>
            </div>
            
            <ul className="space-y-8">
              <li className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>1</div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-1" style={{ color: COLORS.primary }}>Browse Menu</h4>
                  <p className="text-sm opacity-60 leading-relaxed">Explore our signature creations above and pick your favorites.</p>
                </div>
              </li>
              <li className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>2</div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-1" style={{ color: COLORS.primary }}>Chat on WhatsApp</h4>
                  <p className="text-sm opacity-60 leading-relaxed">Simply click "Add to Cart" and send your order directly to our chef via WhatsApp.</p>
                </div>
              </li>
              <li className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>3</div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-1" style={{ color: COLORS.primary }}>Pickup or Delivery</h4>
                  <p className="text-sm opacity-60 leading-relaxed">Coordinate a convenient time for same-day boutique pickup or premium doorstep delivery.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Visit Us Path */}
          <div className="bg-white/50 backdrop-blur-md rounded-[2.5rem] p-10 lg:p-14 border border-white/40 shadow-xl transition-all hover:shadow-2xl hover:bg-white/70 group">
            <div className="flex items-center space-x-4 mb-10">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[#EBB442] text-[#472417] shadow-lg">
                <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 22V12h6v10" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <h3 className="font-heading text-3xl uppercase tracking-tight" style={{ color: COLORS.primary }}>Visit Us</h3>
            </div>
            
            <ul className="space-y-8">
              <li className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>1</div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-1" style={{ color: COLORS.primary }}>Walk In</h4>
                  <p className="text-sm opacity-60 leading-relaxed">Step into our aromatic boutique located in the heart of the city.</p>
                </div>
              </li>
              <li className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>2</div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-1" style={{ color: COLORS.primary }}>Choose Your Desserts</h4>
                  <p className="text-sm opacity-60 leading-relaxed">See our daily freshly-baked showcase and select treats directly from the counter.</p>
                </div>
              </li>
              <li className="flex items-start space-x-6">
                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-sm" style={{ borderColor: COLORS.primary, color: COLORS.primary }}>3</div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-sm mb-1" style={{ color: COLORS.primary }}>Enjoy Fresh Treats</h4>
                  <p className="text-sm opacity-60 leading-relaxed">Indulge in our seating area or have them beautifully packaged to take home.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowToOrder;
