import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { ShoppingBag, Menu, X, PhoneCall, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigateToOrder: () => void;
  onOpenAdmin?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onNavigateToOrder,
  onOpenAdmin
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Benefits', href: '#benefits' },
    { name: 'Ingredients', href: '#ingredients' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Banner Announcement */}
      <div className="bg-gradient-to-r from-[#151A12] via-[#536B32]/40 to-[#151A12] border-b border-[#D4A72C]/20 py-1.5 px-4 text-center text-xs text-[#F1D477] font-medium flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4 text-[#D4A72C]" />
        <span>🇵🇰 FREE Cash on Delivery All Over Pakistan | Official ZARVIQUE Khushab Store</span>
        <a 
          href="https://wa.me/923016775690?text=Hello%20ZARVIQUE%2C%20I%20have%20an%20inquiry%20about%20Hair%20Growth%20Oil"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-1 text-[#F5F1E6] hover:text-[#D4A72C] underline ml-2"
        >
          <PhoneCall className="w-3 h-3" /> WhatsApp: 03016775690
        </a>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#080B08]/95 backdrop-blur-md border-b border-[#D4A72C]/30 shadow-lg py-3'
            : 'bg-[#080B08] border-b border-[#151A12] py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" onClick={() => handleNavClick('#home')}>
            <Logo size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-sm font-medium text-[#F5F1E6] hover:text-[#F1D477] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#D4A72C] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-full bg-[#151A12] border border-[#D4A72C]/30 text-[#F1D477] hover:border-[#D4A72C] hover:text-[#F5F1E6] transition-all"
              title="Shopping Cart"
              aria-label="View Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#D4A72C] text-[#080B08] font-bold text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

            {/* ORDER NOW Gold Button */}
            <button
              onClick={onNavigateToOrder}
              className="hidden sm:inline-flex btn-zarvique-gold px-5 py-2.5 text-xs sm:text-sm tracking-wide uppercase font-bold shadow-md hover:scale-105"
            >
              ORDER NOW
            </button>

            {/* Admin Order Log Drawer Trigger */}
            {onOpenAdmin && (
              <button
                onClick={onOpenAdmin}
                className="hidden md:block text-[11px] text-[#B9B5A8] hover:text-[#F1D477] underline px-1"
                title="View Orders Admin Log"
              >
                Orders Log
              </button>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#151A12] border border-[#D4A72C]/30 text-[#F1D477]"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#080B08] border-b border-[#D4A72C]/30 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-3 py-2 rounded-md text-base font-medium text-[#F5F1E6] hover:bg-[#151A12] hover:text-[#F1D477] border-l-2 border-transparent hover:border-[#D4A72C] transition-all"
                >
                  {link.name}
                </a>
              ))}
            </div>

            <div className="pt-2 border-t border-[#151A12] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigateToOrder();
                }}
                className="w-full btn-zarvique-gold py-3 text-center text-sm font-bold uppercase tracking-wider"
              >
                ORDER NOW
              </button>

              <a
                href="https://wa.me/923016775690?text=Hello%20ZARVIQUE%2C%20I%20want%20to%20order%20ZARVIQUE%20Hair%20Growth%20Oil.%20Please%20share%20the%20order%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 rounded-full border border-[#D4A72C] text-[#F1D477] font-semibold text-sm hover:bg-[#151A12]"
              >
                💬 Order via WhatsApp (03016775690)
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
