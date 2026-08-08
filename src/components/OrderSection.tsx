import React, { useState } from 'react';
import { Truck, ShieldCheck, CheckCircle2, MessageCircle, AlertCircle, ShoppingBag, Tag } from 'lucide-react';
import { STORE_CONFIG, PAKISTANI_CITIES } from '../config/storeConfig';
import { OrderPayload, ProductOption } from '../types';

interface OrderSectionProps {
  initialOption?: ProductOption;
  initialQuantity?: number;
  onOrderSubmitted: (orderResult: any) => void;
}

export const OrderSection: React.FC<OrderSectionProps> = ({
  initialOption = STORE_CONFIG.options[0],
  initialQuantity = 1,
  onOrderSubmitted
}) => {
  const [selectedOption, setSelectedOption] = useState<ProductOption>(initialOption);
  const [quantity, setQuantity] = useState(initialQuantity);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'WHATSAPP'>('COD');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const subtotal = selectedOption.price * quantity;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const deliveryFee = STORE_CONFIG.deliveryCharge;
  const grandTotal = subtotal - discount + deliveryFee;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ZARVIQUE10') {
      setPromoApplied(true);
      setErrorMsg('');
    } else {
      setErrorMsg('Invalid code. Try "ZARVIQUE10" for 10% discount.');
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!phone || phone.replace(/\D/g, '').length < 10) {
      setErrorMsg('Please enter a valid Pakistani phone or WhatsApp number (e.g. 03016775690).');
      return;
    }

    if (!address.trim() || address.length < 5) {
      setErrorMsg('Please enter a complete delivery address.');
      return;
    }

    setIsSubmitting(true);

    const payload: OrderPayload = {
      customerName: fullName,
      phone,
      city,
      address,
      quantity,
      productOptionId: selectedOption.id,
      notes,
      paymentMethod,
      promoCode: promoApplied ? 'ZARVIQUE10' : '',
      totalAmount: grandTotal,
      discountAmount: discount
    };

    try {
      if (paymentMethod === 'WHATSAPP') {
        // Direct WhatsApp order link
        const msg = `Hello ZARVIQUE, I want to place an order for ZARVIQUE Hair Growth Oil:\n\n*Package:* ${selectedOption.name} (${selectedOption.size})\n*Quantity:* ${quantity}\n*Total Price:* PKR ${grandTotal.toLocaleString()}\n*Name:* ${fullName}\n*Phone:* ${phone}\n*City:* ${city}\n*Address:* ${address}\n*Payment Method:* Cash on Delivery\n\nPlease confirm my order!`;
        const waUrl = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=${encodeURIComponent(msg)}`;
        window.open(waUrl, '_blank');
      }

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      setIsSubmitting(false);

      if (data.success) {
        onOrderSubmitted(data);
        setFullName('');
        setPhone('');
        setAddress('');
        setNotes('');
      } else {
        setErrorMsg(data.message || 'Error processing order. Please try again.');
      }
    } catch (err) {
      setIsSubmitting(false);
      setErrorMsg('Failed to connect to order server. Please order via WhatsApp.');
    }
  };

  return (
    <section id="order-form" className="py-16 lg:py-24 bg-[#080B08] border-t border-[#151A12] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Fast & Secure Express Checkout</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
            Order ZARVIQUE Hair Growth Oil
          </h2>
          <p className="text-sm text-[#B9B5A8] mt-2">
            Pay Cash on Delivery (COD) anywhere in Pakistan. No advance payment required!
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4A72C] to-[#F1D477] mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="bg-[#151A12] border border-[#D4A72C]/30 rounded-3xl p-6 sm:p-10 shadow-2xl gold-glow grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Form Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h3 className="text-xl font-serif font-bold text-[#F1D477] border-b border-[#080B08] pb-3 flex items-center justify-between">
              <span>Customer Shipping Information</span>
              <span className="text-xs text-[#25D366] font-sans font-semibold">🇵🇰 Cash on Delivery</span>
            </h3>

            {errorMsg && (
              <div className="bg-red-900/30 border border-red-500/50 text-red-200 p-3 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} className="space-y-4">
              
              {/* Full Name */}
              <div>
                <label className="text-xs font-bold text-[#F1D477] uppercase tracking-wider block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Tariq Mehmood"
                  className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-3 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label className="text-xs font-bold text-[#F1D477] uppercase tracking-wider block mb-1">
                  Phone Number / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03016775690"
                  className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-3 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                />
                <span className="text-[11px] text-[#B9B5A8] mt-1 block">Rider will call this number prior to delivery.</span>
              </div>

              {/* City Selection */}
              <div>
                <label className="text-xs font-bold text-[#F1D477] uppercase tracking-wider block mb-1">
                  City *
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-3 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                >
                  {PAKISTANI_CITIES.map((c) => (
                    <option key={c} value={c} className="bg-[#080B08] text-[#F5F1E6]">
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              {/* Complete Address */}
              <div>
                <label className="text-xs font-bold text-[#F1D477] uppercase tracking-wider block mb-1">
                  Complete Address *
                </label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street Number, Sector / Colony, Landmark"
                  className="w-full bg-[#080B08] border border-[#D4A72C]/30 rounded-xl px-4 py-3 text-sm text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                />
              </div>

              {/* Order Notes */}
              <div>
                <label className="text-xs font-bold text-[#B9B5A8] uppercase tracking-wider block mb-1">
                  Order Notes (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call before delivery / deliver after 2 PM"
                  className="w-full bg-[#080B08] border border-[#D4A72C]/20 rounded-xl px-4 py-2.5 text-xs text-[#F5F1E6] focus:border-[#D4A72C] outline-none"
                />
              </div>

              {/* Payment Method Selector */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-[#F1D477] uppercase tracking-wider block">
                  Select Payment Option:
                </label>
                
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setPaymentMethod('COD')}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'COD'
                        ? 'border-[#D4A72C] bg-[#080B08]'
                        : 'border-[#D4A72C]/20 bg-[#080B08]/40'
                    }`}
                  >
                    <input type="radio" checked={paymentMethod === 'COD'} readOnly className="accent-[#D4A72C]" />
                    <div>
                      <span className="text-xs font-bold text-[#F5F1E6] block">Cash on Delivery</span>
                      <span className="text-[10px] text-[#B9B5A8]">Pay when received</span>
                    </div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('WHATSAPP')}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center gap-2.5 transition-all ${
                      paymentMethod === 'WHATSAPP'
                        ? 'border-[#D4A72C] bg-[#080B08]'
                        : 'border-[#D4A72C]/20 bg-[#080B08]/40'
                    }`}
                  >
                    <input type="radio" checked={paymentMethod === 'WHATSAPP'} readOnly className="accent-[#25D366]" />
                    <div>
                      <span className="text-xs font-bold text-[#25D366] flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5" /> Order via WhatsApp
                      </span>
                      <span className="text-[10px] text-[#B9B5A8]">Instant confirmation</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-zarvique-gold py-4 text-base font-extrabold uppercase tracking-widest shadow-xl hover:scale-[1.02] mt-4 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>PROCESSING ORDER...</span>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-[#080B08]" />
                    <span>PLACE ORDER (PKR {grandTotal.toLocaleString()})</span>
                  </>
                )}
              </button>

            </form>
          </div>

          {/* Right Summary Column */}
          <div className="lg:col-span-5 bg-[#080B08] p-6 rounded-2xl border border-[#D4A72C]/20 space-y-5 text-left flex flex-col justify-between">
            <div>
              <h4 className="text-base font-serif font-bold text-[#F1D477] border-b border-[#151A12] pb-3 flex items-center justify-between">
                <span>Order Summary</span>
                <ShoppingBag className="w-4 h-4 text-[#D4A72C]" />
              </h4>

              {/* Package Selection */}
              <div className="py-4 space-y-3">
                <label className="text-xs text-[#B9B5A8] uppercase font-bold block">Selected Package:</label>
                <select
                  value={selectedOption.id}
                  onChange={(e) => {
                    const opt = STORE_CONFIG.options.find(o => o.id === e.target.value);
                    if (opt) setSelectedOption(opt);
                  }}
                  className="w-full bg-[#151A12] border border-[#D4A72C]/30 rounded-xl px-3 py-2 text-xs text-[#F1D477] font-bold outline-none"
                >
                  {STORE_CONFIG.options.map((o) => (
                    <option key={o.id} value={o.id} className="bg-[#080B08]">
                      {o.name} - PKR {o.price.toLocaleString()}
                    </option>
                  ))}
                </select>

                <div className="flex items-center justify-between text-xs text-[#B9B5A8] pt-2">
                  <span>Quantity:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-2 py-0.5 bg-[#151A12] text-[#F5F1E6] rounded border border-[#D4A72C]/30"
                    >
                      -
                    </button>
                    <span className="font-bold text-[#F1D477]">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-2 py-0.5 bg-[#151A12] text-[#F5F1E6] rounded border border-[#D4A72C]/30"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Promo Code Box */}
              <div className="pt-3 border-t border-[#151A12]">
                <label className="text-xs font-bold text-[#F1D477] block mb-1 flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" /> Promo Discount Code
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Use ZARVIQUE10"
                    className="w-full bg-[#151A12] border border-[#D4A72C]/30 rounded-lg px-3 py-1.5 text-xs text-[#F5F1E6] uppercase outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="btn-zarvique-outline px-3 py-1.5 text-xs font-bold uppercase shrink-0"
                  >
                    Apply
                  </button>
                </div>
                {promoApplied && (
                  <span className="text-[11px] text-[#25D366] font-bold mt-1 block">
                    ✓ Code ZARVIQUE10 applied! (10% OFF)
                  </span>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="py-4 border-t border-[#151A12] space-y-2 text-xs">
                <div className="flex justify-between text-[#B9B5A8]">
                  <span>Item Subtotal:</span>
                  <span className="text-[#F5F1E6]">PKR {subtotal.toLocaleString()}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between text-[#25D366] font-semibold">
                    <span>Discount (10%):</span>
                    <span>- PKR {discount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-[#B9B5A8]">
                  <span>Nationwide Shipping:</span>
                  <span className="text-[#25D366] font-bold">FREE (Cash on Delivery)</span>
                </div>

                <div className="flex justify-between text-base font-extrabold text-[#F1D477] pt-2 border-t border-[#151A12]">
                  <span>Total Payable:</span>
                  <span>PKR {grandTotal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Bottom Guarantees */}
            <div className="bg-[#151A12] p-3 rounded-xl border border-[#D4A72C]/20 text-[11px] text-[#B9B5A8] space-y-1">
              <div className="flex items-center gap-1.5 text-[#F1D477] font-semibold">
                <Truck className="w-4 h-4 text-[#D4A72C]" /> Fast Delivery Across Pakistan
              </div>
              <p>Delivery via TCS / M&P / Leopard Courier in 2-4 business days.</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
