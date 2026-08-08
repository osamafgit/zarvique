import React from 'react';
import { CheckCircle2, MessageCircle, Truck, X, ShoppingBag } from 'lucide-react';
import { STORE_CONFIG } from '../config/storeConfig';

interface OrderConfirmationModalProps {
  orderData: any;
  onClose: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({ orderData, onClose }) => {
  if (!orderData) return null;

  const { orderId, orderSummary } = orderData;
  const whatsappUrl = `https://wa.me/${STORE_CONFIG.whatsappFormatted}?text=Hello%20ZARVIQUE%2C%20I%20placed%20order%20%23${orderId}.%20Please%20confirm%20my%20dispatch%20details.`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B08]/90 backdrop-blur-md animate-fadeIn text-left">
      <div className="bg-[#151A12] border-2 border-[#D4A72C] rounded-3xl max-w-md w-full p-6 sm:p-8 relative shadow-2xl space-y-6 gold-glow">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#B9B5A8] hover:text-[#F5F1E6] p-1 text-lg font-bold"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Success Header */}
        <div className="text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-[#536B32]/30 border-2 border-[#25D366] text-[#25D366] flex items-center justify-center mx-auto mb-2 animate-bounce">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="text-xs font-bold text-[#25D366] uppercase tracking-widest bg-[#25D366]/10 px-3 py-1 rounded-full border border-[#25D366]/30 inline-block">
            Order Confirmed!
          </span>

          <h3 className="text-2xl font-serif font-bold text-[#F1D477]">
            Thank You, {orderSummary?.customerName || 'Valued Customer'}!
          </h3>

          <p className="text-xs text-[#B9B5A8]">
            Your Cash on Delivery order has been successfully recorded at ZARVIQUE.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-[#080B08] p-4 rounded-2xl border border-[#D4A72C]/30 space-y-2 text-xs">
          <div className="flex justify-between items-center border-b border-[#151A12] pb-2">
            <span className="text-[#B9B5A8]">Order Reference:</span>
            <span className="font-mono font-bold text-[#D4A72C] text-sm">{orderId}</span>
          </div>

          <div className="flex justify-between text-[#B9B5A8]">
            <span>Phone:</span>
            <span className="text-[#F5F1E6] font-semibold">{orderSummary?.phone}</span>
          </div>

          <div className="flex justify-between text-[#B9B5A8]">
            <span>City & Address:</span>
            <span className="text-[#F5F1E6] font-semibold truncate max-w-[180px]">{orderSummary?.city}, {orderSummary?.address}</span>
          </div>

          <div className="flex justify-between text-[#B9B5A8]">
            <span>Payment Method:</span>
            <span className="text-[#25D366] font-bold">Cash on Delivery (COD)</span>
          </div>

          <div className="flex justify-between text-[#B9B5A8] pt-1 border-t border-[#151A12] text-sm font-extrabold text-[#F1D477]">
            <span>Amount Payable:</span>
            <span>PKR {orderSummary?.totalAmount?.toLocaleString()}</span>
          </div>
        </div>

        {/* Courier Note */}
        <div className="bg-[#151A12] p-3 rounded-xl border border-[#D4A72C]/20 text-[11px] text-[#B9B5A8] flex items-center gap-2">
          <Truck className="w-5 h-5 text-[#D4A72C] shrink-0" />
          <span>Dispatching from Khushab. Delivery within 2-4 business days. Courier rider will call prior to arrival.</span>
        </div>

        {/* WhatsApp Follow-up CTA */}
        <div className="space-y-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full btn-zarvique-gold py-3.5 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg"
          >
            <MessageCircle className="w-4 h-4 text-[#080B08] fill-[#080B08]" />
            <span>CONFIRM DISPATCH ON WHATSAPP</span>
          </a>

          <button
            onClick={onClose}
            className="w-full text-center py-2 text-xs text-[#B9B5A8] hover:text-[#F1D477] underline"
          >
            Back to ZARVIQUE Store
          </button>
        </div>

      </div>
    </div>
  );
};
