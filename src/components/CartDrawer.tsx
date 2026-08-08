import React from 'react';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { CartItem } from '../types';
import { STORE_CONFIG } from '../config/storeConfig';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (optionId: string, delta: number) => void;
  onRemoveItem: (optionId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-[#080B08]/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#151A12] border-l border-[#D4A72C]/30 text-[#F5F1E6] flex flex-col shadow-2xl">
          
          {/* Cart Header */}
          <div className="p-5 border-b border-[#080B08] flex items-center justify-between bg-[#080B08]">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#D4A72C]" />
              <h3 className="font-serif font-bold text-lg text-[#F1D477]">
                Your Shopping Bag ({cartItems.reduce((a, b) => a + b.quantity, 0)})
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-[#B9B5A8] hover:text-[#F5F1E6] rounded-lg"
              aria-label="Close cart"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-4">
                <ShoppingBag className="w-16 h-16 text-[#D4A72C]/30 mx-auto" />
                <p className="text-sm text-[#B9B5A8]">Your shopping bag is empty.</p>
                <button
                  onClick={onClose}
                  className="btn-zarvique-gold px-6 py-2.5 text-xs font-bold uppercase"
                >
                  BROWSE ZARVIQUE PRODUCTS
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.optionId}
                  className="bg-[#080B08] p-4 rounded-xl border border-[#D4A72C]/20 flex items-center justify-between"
                >
                  <div className="flex-1 pr-3">
                    <h4 className="text-sm font-serif font-bold text-[#F1D477]">{item.name}</h4>
                    <span className="text-xs text-[#B9B5A8] block">{item.size}</span>
                    <span className="text-xs font-bold text-[#F5F1E6] mt-1 block">
                      PKR {item.price.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center bg-[#151A12] border border-[#D4A72C]/30 rounded-lg">
                      <button
                        onClick={() => onUpdateQty(item.optionId, -1)}
                        className="px-2.5 py-1 text-xs text-[#F5F1E6] font-bold"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-[#F1D477]">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQty(item.optionId, 1)}
                        className="px-2.5 py-1 text-xs text-[#F5F1E6] font-bold"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.optionId)}
                      className="text-red-400 hover:text-red-300 p-1"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-[#080B08] bg-[#080B08] space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#B9B5A8]">
                  <span>Subtotal:</span>
                  <span className="text-[#F5F1E6]">PKR {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-[#B9B5A8]">
                  <span>Delivery Charge:</span>
                  <span className="text-[#25D366] font-bold">FREE (Cash on Delivery)</span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#F1D477] pt-2 border-t border-[#151A12]">
                  <span>Total Payable:</span>
                  <span>PKR {subtotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  onClose();
                  onCheckout();
                }}
                className="w-full btn-zarvique-gold py-3.5 text-sm font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 shadow-xl"
              >
                <Zap className="w-4 h-4 text-[#080B08] fill-[#080B08]" />
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[10px] text-center text-[#B9B5A8] flex items-center justify-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366]" /> Cash on Delivery Available Nationwide
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
