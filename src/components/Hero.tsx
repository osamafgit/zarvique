import React from 'react';
import { ShieldCheck, MessageCircle, ArrowRight, Sparkles, Star } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface HeroProps {
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOrderNow }) => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=Hello%20ZARVIQUE%2C%20I%20want%20to%20order%20ZARVIQUE%20Hair%20Growth%20Oil.%20Please%20share%20the%20order%20details.`;

  return (
    <section id="home" className="relative bg-[#080B08] pt-8 pb-16 lg:py-20 overflow-hidden">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#536B32]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#D4A72C]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text & CTA Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151A12] border border-[#D4A72C]/40 text-[#F1D477] text-xs font-semibold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#D4A72C]" />
              <span>100% Pure Botanical Herbal Hair Care</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-extrabold text-[#F5F1E6] leading-tight tracking-tight">
              Say Goodbye to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A72C] via-[#F1D477] to-[#D4A72C]">Excessive Hair Fall.</span>
              <br />
              Hello to <span className="text-[#F1D477]">Stronger, Healthier-Looking Hair.</span>
            </h1>

            {/* Subheading */}
            <p className="text-base sm:text-lg text-[#B9B5A8] max-w-2xl leading-relaxed font-normal">
              <strong className="text-[#F5F1E6] font-semibold">ZARVIQUE Hair Growth Oil</strong> — a premium herbal hair oil formulated to nourish the scalp and help reduce hair fall while supporting stronger-looking hair.
            </p>

            {/* Trust Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 pb-2">
              {STORE_CONFIG.trustPoints.map((point, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-[#F5F1E6] bg-[#151A12]/80 px-3 py-2 rounded-lg border border-[#D4A72C]/20">
                  <ShieldCheck className="w-4 h-4 text-[#D4A72C] shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            {/* Buttons Row */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              {/* ORDER NOW Gold Button */}
              <button
                onClick={onOrderNow}
                className="btn-zarvique-gold px-8 py-4 text-base font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 group shadow-xl hover:scale-105"
              >
                <span>ORDER NOW</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {/* CHAT ON WHATSAPP Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border-2 border-[#D4A72C] text-[#F1D477] hover:bg-[#151A12] hover:text-[#F5F1E6] text-base font-bold transition-all shadow-md"
              >
                <MessageCircle className="w-5 h-5 text-[#25D366]" />
                <span>CHAT ON WHATSAPP</span>
              </a>
            </div>

            {/* Micro Social Proof */}
            <div className="pt-2 flex items-center gap-3 text-xs text-[#B9B5A8]">
              <div className="flex text-[#D4A72C]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D4A72C]" />
                ))}
              </div>
              <span className="text-[#F5F1E6] font-semibold">4.9 / 5.0</span>
              <span>• Trusted by 1,400+ Pakistani Customers across Lahore, Karachi & Khushab</span>
            </div>

          </div>

          {/* Right Product Hero Visual */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Soft Ambient Frame */}
            <div className="relative w-full max-w-md aspect-[4/3] sm:aspect-square rounded-2xl overflow-hidden border border-[#D4A72C]/40 gold-glow bg-[#151A12]">
              <img
                src="/src/assets/images/zarvique_hero_bottle_1786196301163.jpg"
                alt="ZARVIQUE Hair Growth Oil Bottle"
                className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />

              {/* Price Floating Tag */}
              <div className="absolute top-4 right-4 bg-[#080B08]/90 backdrop-blur-md border border-[#D4A72C] rounded-xl p-3 text-right shadow-2xl">
                <span className="text-[10px] text-[#B9B5A8] block uppercase font-bold tracking-wider">Special Offer</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-extrabold text-[#F1D477]">PKR 2,499</span>
                  <span className="text-xs text-[#B9B5A8] line-through">PKR 3,499</span>
                </div>
                <span className="text-[10px] text-[#25D366] font-bold block mt-0.5">Free Cash on Delivery</span>
              </div>

              {/* Bottom Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#080B08]/85 backdrop-blur-md border border-[#D4A72C]/30 rounded-lg p-2.5 text-center text-xs text-[#F5F1E6]">
                🌿 <span className="font-semibold text-[#F1D477]">100% Herbal Formula</span> with Amla, Bhringraj, Rosemary & Black Seed Oil
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
