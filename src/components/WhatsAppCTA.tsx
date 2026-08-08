import React from 'react';
import { MessageCircle, PhoneCall, ShieldCheck, ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

export const WhatsAppCTA: React.FC = () => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=Hello%20ZARVIQUE%2C%20I%20want%20to%20order%20ZARVIQUE%20Hair%20Growth%20Oil.%20Please%20share%20the%20order%20details.`;

  return (
    <section className="py-16 bg-[#151A12] border-t border-b border-[#D4A72C]/30 relative overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#25D366]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="bg-[#080B08] border border-[#D4A72C]/40 rounded-3xl p-8 sm:p-12 shadow-2xl gold-glow space-y-6">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151A12] border border-[#25D366]/40 text-[#25D366] text-xs font-bold uppercase tracking-wider">
            <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#080B08]" />
            <span>Instant Direct Customer Assistance</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6]">
            Want to Order Directly?
          </h2>

          <p className="text-base text-[#B9B5A8] max-w-xl mx-auto leading-relaxed">
            Prefer placing your order over personal chat? Chat with <strong className="text-[#F1D477]">ZARVIQUE</strong> directly on WhatsApp for instant confirmation, custom delivery guidance, or bulk discount queries.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto btn-zarvique-gold px-8 py-4 text-base font-extrabold uppercase tracking-wider flex items-center justify-center gap-3 shadow-xl hover:scale-105"
            >
              <MessageCircle className="w-5 h-5 text-[#080B08] fill-[#080B08]" />
              <span>CHAT WITH ZARVIQUE ON WHATSAPP</span>
              <ArrowRight className="w-4 h-4 text-[#080B08]" />
            </a>
          </div>

          <div className="pt-4 flex items-center justify-center gap-6 text-xs text-[#B9B5A8] border-t border-[#151A12] max-w-md mx-auto">
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5 text-[#D4A72C]" /> {STORE_CONFIG.whatsappNumber}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" /> Official Khushab Line
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
