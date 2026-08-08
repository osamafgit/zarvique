import React, { useState } from 'react';
import { ShoppingBag, Zap, Check, Shield, Truck, Clock, Plus, Minus, Star } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';
import { ProductOption } from '../types';

interface ProductDetailProps {
  onAddToCart: (option: ProductOption, qty: number) => void;
  onBuyNow: (option: ProductOption, qty: number) => void;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart, onBuyNow }) => {
  const [selectedOption, setSelectedOption] = useState<ProductOption>(STORE_CONFIG.options[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'benefits' | 'usage' | 'shipping'>('benefits');

  const handleDecrease = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  return (
    <section id="about" className="py-16 lg:py-24 bg-[#080B08] border-t border-[#151A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Premium Herbal Formulation</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
            Meet ZARVIQUE Hair Growth Oil
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4A72C] to-[#F1D477] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Product Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4A72C]/30 bg-[#151A12] gold-glow">
              <img
                src="/src/assets/images/zarvique_bottle_main_1786196331931.jpg"
                alt="ZARVIQUE Hair Growth Oil Bottle"
                className="w-full aspect-square object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 left-4 bg-[#536B32] text-[#F5F1E6] text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                100% Herbal & Pure
              </div>
              <div className="absolute bottom-4 right-4 bg-[#080B08]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#D4A72C]/40 text-xs text-[#F1D477] font-semibold">
                Khushab, Pakistan
              </div>
            </div>

            {/* Micro Highlights Bar */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#151A12] p-3 rounded-xl border border-[#D4A72C]/20">
                <Truck className="w-5 h-5 text-[#D4A72C] mx-auto mb-1" />
                <span className="text-[11px] text-[#F5F1E6] block font-medium">Free COD Nationwide</span>
              </div>
              <div className="bg-[#151A12] p-3 rounded-xl border border-[#D4A72C]/20">
                <Clock className="w-5 h-5 text-[#D4A72C] mx-auto mb-1" />
                <span className="text-[11px] text-[#F5F1E6] block font-medium">Fast 2-4 Days Delivery</span>
              </div>
              <div className="bg-[#151A12] p-3 rounded-xl border border-[#D4A72C]/20">
                <Shield className="w-5 h-5 text-[#D4A72C] mx-auto mb-1" />
                <span className="text-[11px] text-[#F5F1E6] block font-medium">Authentic Formulation</span>
              </div>
            </div>
          </div>

          {/* Right Product Buy Options & Specs */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            {/* Title & Ratings */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-[#D4A72C]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#D4A72C]" />
                  ))}
                </div>
                <span className="text-xs font-bold text-[#F1D477]">4.9 (1,400+ Reviews)</span>
                <span className="text-xs text-[#B9B5A8]">• Verified Purchase</span>
              </div>
              
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#F5F1E6]">
                ZARVIQUE Hair Growth Oil
              </h1>
              <p className="text-sm text-[#B9B5A8] mt-2 leading-relaxed">
                A carefully designed hair-care oil created to nourish the scalp, strengthen hair from the roots and help reduce everyday hair fall.
              </p>
            </div>

            {/* Select Bundle / Size Option */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-[#F1D477] uppercase tracking-wider block">
                Select Package / Size:
              </label>
              
              <div className="grid grid-cols-1 gap-3">
                {STORE_CONFIG.options.map((option) => {
                  const isSelected = selectedOption.id === option.id;
                  return (
                    <div
                      key={option.id}
                      onClick={() => setSelectedOption(option)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all relative ${
                        isSelected
                          ? 'border-[#D4A72C] bg-[#151A12] shadow-md ring-1 ring-[#D4A72C]'
                          : 'border-[#D4A72C]/20 bg-[#151A12]/50 hover:border-[#D4A72C]/50'
                      }`}
                    >
                      {option.isPopular && (
                        <span className="absolute -top-2.5 right-4 bg-[#D4A72C] text-[#080B08] text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full">
                          BEST VALUE
                        </span>
                      )}

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${isSelected ? 'border-[#D4A72C] bg-[#D4A72C]' : 'border-[#B9B5A8]'}`}>
                            {isSelected && <Check className="w-3.5 h-3.5 text-[#080B08] stroke-[3]" />}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-[#F5F1E6]">{option.name}</h4>
                            <p className="text-xs text-[#B9B5A8]">{option.size} • {option.description}</p>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-base font-extrabold text-[#F1D477]">
                            PKR {option.price.toLocaleString()}
                          </div>
                          <div className="text-xs text-[#B9B5A8] line-through">
                            PKR {option.originalPrice.toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Stock Availability */}
            <div className="flex items-center justify-between bg-[#151A12] p-3 rounded-lg border border-[#D4A72C]/20 text-xs">
              <span className="text-[#F5F1E6] flex items-center gap-1.5 font-medium">
                <span className="w-2 h-2 rounded-full bg-[#25D366] animate-ping"></span>
                Status: <strong className="text-[#25D366]">In Stock (Fresh Batch)</strong>
              </span>
              <span className="text-[#B9B5A8]">Dispatch in 24 hours</span>
            </div>

            {/* Quantity Selector & Action CTAs */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold text-[#F1D477] uppercase tracking-wider">Quantity:</span>
                <div className="flex items-center bg-[#151A12] border border-[#D4A72C]/40 rounded-lg">
                  <button
                    onClick={handleDecrease}
                    className="p-2.5 text-[#F5F1E6] hover:text-[#D4A72C] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-base font-bold text-[#F1D477]">{quantity}</span>
                  <button
                    onClick={handleIncrease}
                    className="p-2.5 text-[#F5F1E6] hover:text-[#D4A72C] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  onClick={() => onAddToCart(selectedOption, quantity)}
                  className="btn-zarvique-outline py-3.5 px-6 font-bold text-sm uppercase flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>ADD TO CART</span>
                </button>

                <button
                  onClick={() => onBuyNow(selectedOption, quantity)}
                  className="btn-zarvique-gold py-3.5 px-6 font-extrabold text-sm uppercase flex items-center justify-center gap-2 shadow-lg hover:scale-105"
                >
                  <Zap className="w-4 h-4 text-[#080B08] fill-[#080B08]" />
                  <span>BUY NOW (PKR {(selectedOption.price * quantity).toLocaleString()})</span>
                </button>
              </div>
            </div>

            {/* Information Accordion Tabs */}
            <div className="pt-4 border-t border-[#151A12]">
              <div className="flex border-b border-[#151A12] gap-4">
                <button
                  onClick={() => setActiveTab('benefits')}
                  className={`pb-2 text-xs font-bold uppercase transition-colors relative ${
                    activeTab === 'benefits' ? 'text-[#F1D477] border-b-2 border-[#D4A72C]' : 'text-[#B9B5A8]'
                  }`}
                >
                  Key Highlights
                </button>
                <button
                  onClick={() => setActiveTab('usage')}
                  className={`pb-2 text-xs font-bold uppercase transition-colors relative ${
                    activeTab === 'usage' ? 'text-[#F1D477] border-b-2 border-[#D4A72C]' : 'text-[#B9B5A8]'
                  }`}
                >
                  Formula Safety
                </button>
                <button
                  onClick={() => setActiveTab('shipping')}
                  className={`pb-2 text-xs font-bold uppercase transition-colors relative ${
                    activeTab === 'shipping' ? 'text-[#F1D477] border-b-2 border-[#D4A72C]' : 'text-[#B9B5A8]'
                  }`}
                >
                  Shipping & COD
                </button>
              </div>

              <div className="py-3 text-xs text-[#B9B5A8] leading-relaxed">
                {activeTab === 'benefits' && (
                  <ul className="space-y-1.5">
                    <li>✓ Formulated with Amla, Bhringraj, Rosemary, and Black Seed Oil.</li>
                    <li>✓ Helps reduce everyday hair fall by strengthening hair roots.</li>
                    <li>✓ Deeply nourishes dry scalp without mineral oils or artificial silicones.</li>
                  </ul>
                )}
                {activeTab === 'usage' && (
                  <p>
                    ZARVIQUE is 100% botanical, free from harsh parabens, sulphates, and synthetic dyes. Suitable for both men and women of all hair types.
                  </p>
                )}
                {activeTab === 'shipping' && (
                  <p>
                    Free Cash on Delivery available across Pakistan including Lahore, Karachi, Islamabad, Rawalpindi, Khushab, Faisalabad, Multan, and rural districts. Delivery time is 2-4 working days.
                  </p>
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
