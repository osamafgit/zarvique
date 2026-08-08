import React from 'react';
import { Sparkles, Calendar, HeartHandshake, CheckCircle2 } from 'lucide-react';

export const HairCareJourney: React.FC = () => {
  const timeline = [
    {
      period: "WEEKS 1 – 2",
      title: "Scalp Hydration & Soothing",
      desc: "Scalp feels nourished, moisturized, and less prone to dryness or flakiness. Hair strands feel softer to touch.",
      icon: <Calendar className="w-5 h-5 text-[#D4A72C]" />
    },
    {
      period: "WEEKS 3 – 4",
      title: "Reduced Everyday Hair Fall",
      desc: "Regular nourishment helps strengthen hair roots, resulting in noticeably less hair strand breakage during washing and combing.",
      icon: <Sparkles className="w-5 h-5 text-[#D4A72C]" />
    },
    {
      period: "WEEKS 6 – 8+",
      title: "Stronger Hair Texture & Luster",
      desc: "Hair strands display improved natural shine, smoother cuticle alignment, and an overall fuller, healthier appearance.",
      icon: <HeartHandshake className="w-5 h-5 text-[#D4A72C]" />
    }
  ];

  return (
    <section className="py-16 lg:py-24 bg-[#151A12] border-t border-b border-[#D4A72C]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text & Timeline */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Realistic & Honest Hair Care</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
                Your Hair-Care Journey Starts Here
              </h2>
              <p className="text-sm text-[#B9B5A8] mt-3 leading-relaxed">
                Hair health is a gradual, holistic process. ZARVIQUE Hair Growth Oil provides consistent topical botanical nutrition to foster the ideal scalp environment.
              </p>
            </div>

            {/* Timeline Cards */}
            <div className="space-y-4">
              {timeline.map((item, idx) => (
                <div key={idx} className="bg-[#080B08] p-5 rounded-xl border border-[#D4A72C]/20 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-[#151A12] border border-[#D4A72C]/30 shrink-0 mt-1">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold text-[#536B32] uppercase tracking-wider bg-[#536B32]/10 px-2 py-0.5 rounded border border-[#536B32]/30">
                      {item.period}
                    </span>
                    <h3 className="text-base font-serif font-bold text-[#F1D477] mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#B9B5A8] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#B9B5A8]">
              <CheckCircle2 className="w-4 h-4 text-[#536B32]" />
              <span>Free from misleading speed claims. Formulated for steady, natural hair wellness.</span>
            </div>
          </div>

          {/* Right Lifestyle Application Image */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4A72C]/30 gold-glow bg-[#080B08]">
              <img
                src="/src/assets/images/zarvique_application_1786196373303.jpg"
                alt="ZARVIQUE Hair Oil Application Routine"
                className="w-full h-80 sm:h-[420px] object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080B08] via-transparent to-transparent opacity-70"></div>
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#080B08]/90 backdrop-blur-md rounded-xl border border-[#D4A72C]/30 text-center">
                <span className="text-xs font-bold text-[#F1D477] block">A Pure Self-Care Ritual</span>
                <span className="text-[11px] text-[#B9B5A8]">Nourish your hair roots with every drop</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
