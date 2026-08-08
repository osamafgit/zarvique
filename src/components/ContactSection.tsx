import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface ContactSectionProps {
  onOrderNow: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOrderNow }) => {
  const [msgSent, setMsgSent] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=Hello%20ZARVIQUE%2C%20I%20have%20an%20inquiry%20about%20Hair%20Growth%20Oil`;

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) return;

    // Send via WhatsApp
    const waText = `Hello ZARVIQUE,\n\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;
    const url = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=${encodeURIComponent(waText)}`;
    window.open(url, '_blank');

    setMsgSent(true);
    setTimeout(() => {
      setMsgSent(false);
      setName('');
      setPhone('');
      setMessage('');
    }, 2000);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#080B08] border-t border-[#151A12] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Get in Touch</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
            Contact ZARVIQUE
          </h2>
          <p className="text-sm text-[#B9B5A8] mt-2">
            Our team in Khushab is ready to assist you with order inquiries and scalp care guidance.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4A72C] to-[#F1D477] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 bg-[#151A12] border border-[#D4A72C]/30 p-8 rounded-3xl space-y-6 text-left shadow-xl">
            <h3 className="text-2xl font-serif font-bold text-[#F1D477]">
              ZARVIQUE Hair Growth Oil
            </h3>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#080B08] border border-[#D4A72C]/30 text-[#D4A72C] shrink-0 mt-1">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#B9B5A8] uppercase font-bold block">Physical Location</span>
                  <span className="text-sm font-semibold text-[#F5F1E6]">{STORE_CONFIG.location}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-[#080B08] border border-[#D4A72C]/30 text-[#D4A72C] shrink-0 mt-1">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#B9B5A8] uppercase font-bold block">WhatsApp & Helpline</span>
                  <span className="text-sm font-semibold text-[#F5F1E6]">{STORE_CONFIG.whatsappNumber}</span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-6 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full btn-zarvique-gold py-3.5 px-6 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
              >
                <MessageCircle className="w-4 h-4 text-[#080B08] fill-[#080B08]" />
                <span>WHATSAPP US ({STORE_CONFIG.whatsappNumber})</span>
              </a>

              <button
                onClick={onOrderNow}
                className="w-full btn-zarvique-outline py-3.5 px-6 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>ORDER NOW</span>
              </button>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7 bg-[#151A12] border border-[#D4A72C]/20 p-8 rounded-3xl text-left shadow-xl">
            <h3 className="text-xl font-serif font-bold text-[#F1D477] mb-4">
              Send a Quick Message
            </h3>

            {msgSent ? (
              <div className="bg-[#536B32]/30 border border-[#25D366] text-[#25D366] p-4 rounded-xl text-center text-sm font-bold flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5" /> Opening WhatsApp with your message...
              </div>
            ) : (
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div>
                  <label className="text-xs font-bold text-[#F1D477] block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Abdullah Khan"
                    className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#F1D477] block mb-1">Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03016775690"
                    className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#F1D477] block mb-1">Message / Question *</label>
                  <textarea
                    required
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help you with ZARVIQUE Hair Growth Oil?"
                    className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-2.5 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-zarvique-gold py-3 text-xs font-extrabold uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-[#080B08]" />
                  <span>SEND INQUIRY TO WHATSAPP</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
