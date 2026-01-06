
import React from 'react';
import { COLORS } from '../constants';

const WhyUs: React.FC = () => {
  const benefits = [
    {
      title: "Freshly Baked Daily",
      description: "Our ovens never rest. Every pastry is hand-crafted in the early hours to ensure peak freshness for your first bite.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Premium Ingredients",
      description: "We source only the finest: Madagascar vanilla, Belgian chocolate, and local organic dairy for an uncompromising taste.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Custom Orders",
      description: "From dream weddings to intimate birthdays, our pastry chefs collaborate with you to create unique, edible art.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21a9 9 0 100-18 9 9 0 000 18z" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M9 10l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      title: "Same-Day Pickup",
      description: "Craving something sweet now? Order from our signature collection and collect it from our boutique within hours.",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" className="w-8 h-8" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M13 20h7a2 2 0 002-2V6a2 2 0 00-2-2H4a2 2 0 00-2 2v7" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row items-center justify-between mb-20">
          <div className="max-w-2xl text-center md:text-left">
            <h2 className="font-heading text-4xl md:text-6xl uppercase tracking-tighter mb-6" style={{ color: COLORS.primary }}>
              Why People<br/>Love Us
            </h2>
            <div className="w-20 h-1.5 rounded-full mb-8 mx-auto md:mx-0" style={{ backgroundColor: COLORS.accent }}></div>
          </div>
          <p className="max-w-md text-lg opacity-70 text-center md:text-left" style={{ color: COLORS.primary }}>
            Our commitment to excellence goes beyond the plate. We believe in quality, craftsmanship, and the joy of a perfect treat.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="flex flex-col space-y-6 group">
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-3 shadow-sm"
                style={{ backgroundColor: `${COLORS.accent}20`, color: COLORS.primary }}
              >
                {benefit.icon}
              </div>
              <div>
                <h3 className="font-heading text-xl uppercase tracking-tight mb-3" style={{ color: COLORS.primary }}>
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed opacity-60" style={{ color: COLORS.primary }}>
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
