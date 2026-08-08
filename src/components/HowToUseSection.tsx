import React from 'react';
import { Droplet, Hand, Sparkles, CheckCircle } from 'lucide-react';

export const HowToUseSection: React.FC = () => {
  const steps = [
    {
      step: "01",
      title: "APPLY",
      description: "Apply a suitable amount of ZARVIQUE oil to the scalp and hair roots using the precision dropper or fingertips.",
      icon: <Droplet className="w-6 h-6 text-[#080B08]" />
    },
    {
      step: "02",
      title: "MASSAGE",
      description: "Gently massage the scalp in circular motions for 5 to 10 minutes to promote relaxation and nourish follicles.",
      icon: <Hand className="w-6 h-6 text-[#080B08]" />
    },
    {
      step: "03",
      title: "LEAVE & WASH",
      description: "Leave according to the product instructions (at least 2 hours or overnight) and wash with a mild gentle shampoo.",
      icon: <Sparkles className="w-6 h-6 text-[#080B08]" />
    }
  ];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-[#080B08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Simple Daily Routine</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
            How to Use ZARVIQUE Hair Oil
          </h2>
          <p className="text-sm text-[#B9B5A8] mt-3">
            3 simple steps to integrate into your weekly routine for optimal hair and scalp nourishment.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4A72C] to-[#F1D477] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item, index) => (
            <div
              key={item.step}
              className="bg-[#151A12] border border-[#D4A72C]/30 rounded-2xl p-8 relative flex flex-col items-center text-center group hover:border-[#D4A72C] transition-all shadow-xl"
            >
              {/* Step Gold Number Badge */}
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#D4A72C] to-[#F1D477] flex items-center justify-center font-bold text-lg text-[#080B08] mb-6 shadow-lg group-hover:scale-110 transition-transform">
                {item.icon}
              </div>

              <span className="text-xs font-extrabold text-[#D4A72C] tracking-widest uppercase mb-1">
                STEP {item.step}
              </span>

              <h3 className="text-xl font-serif font-bold text-[#F1D477] mb-3">
                {item.title}
              </h3>

              <p className="text-sm text-[#B9B5A8] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Important Usage Note */}
        <div className="mt-12 bg-[#151A12]/80 border border-[#D4A72C]/30 rounded-xl p-4 max-w-2xl mx-auto text-center flex items-center justify-center gap-3">
          <CheckCircle className="w-5 h-5 text-[#536B32] shrink-0" />
          <p className="text-xs sm:text-sm font-semibold text-[#F5F1E6]">
            For best results, use consistently 3 to 4 times a week according to the product directions.
          </p>
        </div>

      </div>
    </section>
  );
};
