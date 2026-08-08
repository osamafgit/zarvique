import React, { useEffect, useState } from 'react';
import { X, RefreshCw, ShoppingBag, PhoneCall, MapPin } from 'lucide-react';

interface AdminOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminOrdersModal: React.FC<AdminOrdersModalProps> = ({ isOpen, onClose }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders');
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchOrders();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B08]/90 backdrop-blur-md text-left animate-fadeIn">
      <div className="bg-[#151A12] border border-[#D4A72C] rounded-2xl max-w-3xl w-full p-6 relative shadow-2xl flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#080B08]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#D4A72C]" />
            <h3 className="font-serif font-bold text-lg text-[#F1D477]">
              Stored Customer Orders Log ({orders.length})
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={fetchOrders}
              className="p-1.5 text-[#D4A72C] hover:text-[#F1D477] bg-[#080B08] rounded-lg border border-[#D4A72C]/30"
              title="Refresh Orders"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-[#B9B5A8] hover:text-[#F5F1E6]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Orders List */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {orders.length === 0 ? (
            <div className="text-center py-12 text-xs text-[#B9B5A8]">
              No orders placed yet. Submit an order in the checkout form to see it logged here!
            </div>
          ) : (
            orders.map((o) => (
              <div
                key={o.id}
                className="bg-[#080B08] p-4 rounded-xl border border-[#D4A72C]/30 text-xs space-y-2"
              >
                <div className="flex items-center justify-between border-b border-[#151A12] pb-2">
                  <span className="font-mono font-bold text-[#D4A72C]">{o.id}</span>
                  <span className="text-[10px] text-[#25D366] bg-[#25D366]/10 px-2 py-0.5 rounded border border-[#25D366]/20 font-semibold">
                    {o.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#B9B5A8]">
                  <div>
                    <span className="text-[#F5F1E6] font-bold block">{o.customerName}</span>
                    <span className="flex items-center gap-1 mt-0.5">
                      <PhoneCall className="w-3 h-3 text-[#D4A72C]" /> {o.phone}
                    </span>
                  </div>

                  <div>
                    <span className="flex items-center gap-1 text-[#F5F1E6]">
                      <MapPin className="w-3 h-3 text-[#D4A72C]" /> {o.city}: {o.address}
                    </span>
                    <span className="text-[10px] text-[#B9B5A8] block mt-0.5">Date: {o.createdAt}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#151A12] flex justify-between font-bold text-[#F1D477]">
                  <span>Total Amount: PKR {o.totalAmount?.toLocaleString()}</span>
                  <span>Payment: {o.paymentMethod}</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-[#080B08] text-right">
          <button
            onClick={onClose}
            className="btn-zarvique-gold px-5 py-2 text-xs font-bold uppercase"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
