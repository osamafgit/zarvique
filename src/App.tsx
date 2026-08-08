import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductDetail } from './components/ProductDetail';
import { BenefitsSection } from './components/BenefitsSection';
import { IngredientsSection } from './components/IngredientsSection';
import { HowToUseSection } from './components/HowToUseSection';
import { HairCareJourney } from './components/HairCareJourney';
import { ReviewsSection } from './components/ReviewsSection';
import { OrderSection } from './components/OrderSection';
import { WhatsAppCTA } from './components/WhatsAppCTA';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { StickyMobileBar } from './components/StickyMobileBar';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { AdminOrdersModal } from './components/AdminOrdersModal';
import { STORE_CONFIG, REVIEWS_DATA } from './config/storeConfig';
import { CartItem, ProductOption, ReviewItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProductOption, setSelectedProductOption] = useState<ProductOption>(STORE_CONFIG.options[0]);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(REVIEWS_DATA);

  // Fetch live store configuration and reviews on load
  useEffect(() => {
    fetch('/api/config')
      .then((res) => res.json())
      .then((data) => {
        if (data.reviews && Array.isArray(data.reviews)) {
          setReviewsList(data.reviews);
        }
      })
      .catch((err) => console.log('Store config loaded locally', err));
  }, []);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleAddToCart = (option: ProductOption, qty: number) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.optionId === option.id);
      if (existing) {
        return prev.map((i) =>
          i.optionId === option.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          optionId: option.id,
          name: option.name,
          size: option.size,
          price: option.price,
          quantity: qty,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleBuyNow = (option: ProductOption, qty: number) => {
    setSelectedProductOption(option);
    setSelectedQuantity(qty);
    handleAddToCart(option, qty);
    scrollToSection('#order-form');
  };

  const handleUpdateCartQty = (optionId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.optionId === optionId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (optionId: string) => {
    setCartItems((prev) => prev.filter((i) => i.optionId !== optionId));
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.querySelector(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddReview = async (newRev: {
    author: string;
    city: string;
    rating: number;
    comment: string;
  }) => {
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newRev),
      });
      const data = await res.json();
      if (data.success && data.review) {
        setReviewsList((prev) => [data.review, ...prev]);
        return true;
      }
    } catch (err) {
      console.error('Failed to post review', err);
    }
    return false;
  };

  return (
    <div className="min-h-screen bg-[#080B08] text-[#F5F1E6] font-sans antialiased selection:bg-[#D4A72C] selection:text-[#080B08]">
      {/* Sticky Top Header */}
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateToOrder={() => scrollToSection('#order-form')}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero onOrderNow={() => scrollToSection('#order-form')} />

        {/* 2. Product Spotlight & Buying Options */}
        <ProductDetail
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />

        {/* 3. Why Choose ZARVIQUE (Benefits) */}
        <BenefitsSection />

        {/* 4. 10 Herbal Ingredients */}
        <IngredientsSection />

        {/* 5. How To Use (3 Steps) */}
        <HowToUseSection />

        {/* 6. Realistic Hair Care Journey & Timeline */}
        <HairCareJourney />

        {/* 7. Customer Reviews */}
        <ReviewsSection
          reviews={reviewsList}
          onAddReview={handleAddReview}
        />

        {/* 8. Express Checkout & Order Form */}
        <OrderSection
          initialOption={selectedProductOption}
          initialQuantity={selectedQuantity}
          onOrderSubmitted={(data) => setConfirmedOrder(data)}
        />

        {/* 9. Direct WhatsApp CTA Banner */}
        <WhatsAppCTA />

        {/* 10. Contact Section */}
        <ContactSection onOrderNow={() => scrollToSection('#order-form')} />
      </main>

      {/* Footer */}
      <Footer onNavigateToSection={scrollToSection} />

      {/* Slide-out Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => scrollToSection('#order-form')}
      />

      {/* Mobile Sticky Purchase Bar */}
      <StickyMobileBar onOrderNow={() => scrollToSection('#order-form')} />

      {/* Order Confirmation Modal */}
      {confirmedOrder && (
        <OrderConfirmationModal
          orderData={confirmedOrder}
          onClose={() => setConfirmedOrder(null)}
        />
      )}

      {/* Admin Order Log Drawer/Modal */}
      <AdminOrdersModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />
    </div>
  );
}
