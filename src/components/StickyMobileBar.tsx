import React from 'react';
import { ShoppingBag, MessageCircle } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface StickyMobileBarProps {
  onOrderNow: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({ onOrderNow }) => {
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=Hello%20ZARVIQUE%2C%20I%20want%20to%20order%20ZARVIQUE%20Hair%20Growth%20Oil.%20Please%20share%20the%20order%20details.`;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-[#080B08]/95 backdrop-blur-md border-t border-[#D4A72C]/40 p-2.5 px-4 flex items-center gap-2 shadow-2xl">
      {/* WhatsApp Quick Link */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 border border-[#25D366] text-[#25D366] py-3 rounded-full text-center text-xs font-bold flex items-center justify-center gap-1.5 bg-[#151A12]"
      >
        <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#080B08]" />
        <span>WHATSAPP</span>
      </a>

      {/* ORDER NOW Primary CTA */}
      <button
        onClick={onOrderNow}
        className="flex-[1.5] btn-zarvique-gold py-3 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg"
      >
        <ShoppingBag className="w-4 h-4 text-[#080B08]" />
        <span>ORDER NOW</span>
      </button>
    </div>
  );
};
