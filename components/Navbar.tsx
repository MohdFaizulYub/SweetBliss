
import React from 'react';
import { NAV_LINKS_LEFT, NAV_LINKS_RIGHT, COLORS } from '../constants';
import { ViewType } from '../App';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onNavigate: (target: string | ViewType) => void;
  activeView: ViewType;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeView }) => {
  const { totalItems, setIsCartOpen } = useCart();

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = href.replace('#', '');
    if (target === '') onNavigate('home');
    else if (target === 'story') onNavigate('story');
    else if (target === 'menu') onNavigate('menu');
    else onNavigate(target);
  };

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-6xl z-50">
      <div 
        className="bg-white rounded-full py-4 px-10 shadow-lg flex items-center justify-between border border-[#472417]/5"
        style={{ color: COLORS.primary }}
      >
        {/* Left Links */}
        <div className="hidden lg:flex space-x-8 font-semibold text-sm uppercase tracking-wider">
          {NAV_LINKS_LEFT.map((link) => (
            <button 
              key={link.label} 
              onClick={(e) => handleLinkClick(e as any, link.href)}
              className={`hover:opacity-60 transition-opacity uppercase tracking-widest text-[11px] font-bold ${
                (activeView === 'story' && link.href === '#story') || (activeView === 'menu' && link.href === '#menu')
                ? 'text-[#EBB442]' 
                : ''
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Centered Logo */}
        <button 
          onClick={() => onNavigate('home')}
          className="font-heading text-2xl tracking-tighter hover:scale-105 transition-transform"
        >
          SWEET BLISS
        </button>

        {/* Right Links & Icons */}
        <div className="flex items-center space-x-8">
          <div className="hidden lg:flex space-x-8 font-semibold text-sm uppercase tracking-wider">
            {NAV_LINKS_RIGHT.map((link) => (
              <button 
                key={link.label} 
                onClick={(e) => handleLinkClick(e as any, link.href)}
                className="hover:opacity-60 transition-opacity uppercase tracking-widest text-[11px] font-bold"
              >
                {link.label}
              </button>
            ))}
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="hover:scale-110 transition-transform relative group"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span 
                  className="absolute -top-2 -right-2 w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-black text-white animate-pop-in"
                  style={{ backgroundColor: COLORS.accent }}
                >
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;