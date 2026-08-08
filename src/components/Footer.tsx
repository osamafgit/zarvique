import React, { useState } from 'react';
import { Logo } from './Logo';
import { STORE_CONFIG } from '../config/storeConfig';
import { ShieldCheck, Lock, FileText, PhoneCall, MapPin, X } from 'lucide-react';

interface FooterProps {
  onNavigateToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateToSection }) => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#080B08] border-t border-[#D4A72C]/30 text-[#B9B5A8] pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#151A12]">
          
          {/* Col 1: Brand & Tagline */}
          <div className="md:col-span-5 space-y-4 text-left">
            <Logo size="lg" />
            <p className="text-sm text-[#F1D477] font-serif italic font-semibold">
              "{STORE_CONFIG.tagline}"
            </p>
            <p className="text-xs text-[#B9B5A8] max-w-sm leading-relaxed">
              ZARVIQUE is a Pakistani herbal hair-care brand based in Khushab, dedicated to crafting 100% natural, nutrient-dense topical hair growth oil for healthier scalp and hair.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#25D366] font-semibold pt-2">
              <ShieldCheck className="w-4 h-4 text-[#D4A72C]" />
              <span>Official Registered Pakistani Hair Care Product</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="text-sm font-serif font-bold text-[#F1D477] uppercase tracking-wider">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'About', 'Benefits', 'Ingredients', 'How It Works', 'Reviews', 'Contact'].map((link) => {
                const href = `#${link.toLowerCase().replace(/\s+/g, '-')}`;
                return (
                  <li key={link}>
                    <a
                      href={href}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateToSection(href);
                      }}
                      className="hover:text-[#F1D477] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 3: Contact & Legal */}
          <div className="md:col-span-4 space-y-3 text-left">
            <h4 className="text-sm font-serif font-bold text-[#F1D477] uppercase tracking-wider">
              Khushab Store & Support
            </h4>
            <div className="text-xs space-y-2 text-[#B9B5A8]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4A72C]" /> {STORE_CONFIG.location}
              </p>
              <p className="flex items-center gap-2">
                <PhoneCall className="w-3.5 h-3.5 text-[#D4A72C]" /> Helpline / WhatsApp: {STORE_CONFIG.whatsappNumber}
              </p>
            </div>

            <div className="pt-3 flex flex-wrap gap-4 text-xs font-semibold">
              <button
                onClick={() => setActiveModal('privacy')}
                className="text-[#D4A72C] hover:text-[#F1D477] underline flex items-center gap-1"
              >
                <Lock className="w-3 h-3" /> Privacy Policy
              </button>
              <button
                onClick={() => setActiveModal('terms')}
                className="text-[#D4A72C] hover:text-[#F1D477] underline flex items-center gap-1"
              >
                <FileText className="w-3 h-3" /> Terms & Conditions
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-xs text-[#B9B5A8] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ZARVIQUE. All Rights Reserved.</p>
          <p className="text-[11px] text-[#D4A72C]">
            Khushab, Punjab, Pakistan • Premium Herbal E-Commerce
          </p>
        </div>

      </div>

      {/* Policy Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B08]/85 backdrop-blur-sm animate-fadeIn text-left">
          <div className="bg-[#151A12] border border-[#D4A72C] rounded-2xl max-w-lg w-full p-6 relative shadow-2xl space-y-4 max-h-[80vh] overflow-y-auto">
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 text-[#B9B5A8] hover:text-[#F5F1E6] p-1 text-lg font-bold"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'privacy' ? (
              <>
                <h3 className="text-xl font-serif font-bold text-[#F1D477]">Privacy Policy</h3>
                <div className="text-xs text-[#B9B5A8] space-y-2 leading-relaxed">
                  <p>At ZARVIQUE, we value customer privacy. Information collected during Cash on Delivery ordering (Full Name, Phone Number, City, Complete Address) is strictly used to deliver your hair growth oil order safely via courier.</p>
                  <p>We do not share, sell or rent your personal information to third parties.</p>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-xl font-serif font-bold text-[#F1D477]">Terms & Conditions</h3>
                <div className="text-xs text-[#B9B5A8] space-y-2 leading-relaxed">
                  <p>ZARVIQUE Hair Growth Oil is a topical botanical hair care formula designed to nourish the scalp and hair roots. Individual results may vary depending on hair type, consistency of usage, diet, and lifestyle.</p>
                  <p>All Cash on Delivery orders placed through our website or WhatsApp are dispatched from Khushab, Pakistan, with expected delivery in 2 to 4 working days.</p>
                </div>
              </>
            )}

            <button
              onClick={() => setActiveModal(null)}
              className="w-full btn-zarvique-gold py-2.5 text-xs font-bold uppercase tracking-wider mt-4"
            >
              Close Window
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
