import React from 'react';
import { BENEFITS_DATA } from '../config/storeConfig';
import { ShieldCheck, Droplet, Zap, Sparkles } from 'lucide-react';

export const BenefitsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-[#D4A72C]" />;
      case 'Droplet':
        return <Droplet className="w-8 h-8 text-[#D4A72C]" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-[#D4A72C]" />;
      case 'Sparkles':
        return <Sparkles className="w-8 h-8 text-[#D4A72C]" />;
      default:
        return <ShieldCheck className="w-8 h-8 text-[#D4A72C]" />;
    }
  };

  return (
    <section id="benefits" className="py-16 lg:py-24 bg-[#080B08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Targeted Hair Care Solutions</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
            Why Choose ZARVIQUE?
          </h2>
          <p className="text-sm text-[#B9B5A8] mt-3">
            Formulated to deliver pure essential botanical nutrition directly to your scalp and hair follicles.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4A72C] to-[#F1D477] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BENEFITS_DATA.map((benefit) => (
            <div
              key={benefit.id}
              className="card-zarvique p-6 rounded-2xl flex flex-col justify-between relative group"
            >
              <div>
                {/* Top Icon Badge */}
                <div className="w-14 h-14 rounded-xl bg-[#080B08] border border-[#D4A72C]/30 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:border-[#D4A72C] transition-all duration-300">
                  {getIcon(benefit.iconName)}
                </div>

                {/* Tag */}
                <span className="text-[10px] font-extrabold text-[#536B32] uppercase tracking-wider bg-[#536B32]/10 px-2.5 py-1 rounded-md border border-[#536B32]/20 mb-3 inline-block">
                  {benefit.highlight}
                </span>

                {/* Card Title */}
                <h3 className="text-xl font-serif font-bold text-[#F1D477] mb-3">
                  {benefit.title}
                </h3>

                {/* Card Body */}
                <p className="text-sm text-[#B9B5A8] leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              {/* Bottom Subtle Gold Accent Line */}
              <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#D4A72C]/30 to-transparent mt-6 group-hover:via-[#D4A72C] transition-all"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
