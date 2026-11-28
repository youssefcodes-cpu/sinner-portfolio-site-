/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { MenuDrawer } from './components/MenuDrawer';
import { CartDrawer } from './components/CartDrawer';
import { HeroSection } from './sections/HeroSection';
import { SignatureStyleSection } from './sections/SignatureStyleSection';
import { ProductsSection } from './sections/ProductsSection';
import { ProductDetailSection } from './sections/ProductDetailSection';
import { CheckoutSection } from './sections/CheckoutSection';
import { AutumnWinterSection } from './sections/AutumnWinterSection';
import { NewsletterSection } from './sections/NewsletterSection';
import { FooterSection } from './sections/FooterSection';
import { useCart } from './hooks/useCart';
import { PRODUCTS } from './lib/constants';
import { initLenis, getLenis } from './lib/lenis';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [view, setView] = useState<'home' | 'product' | 'checkout'>(() => {
    if (typeof window !== 'undefined' && window.location.pathname === '/checkout') {
      return 'checkout';
    }
    return 'home';
  });

  const {
    items,
    removeItem,
    updateQuantity,
    addToCart,
    clearCart,
    totalCount,
    subtotal,
  } = useCart();

  useEffect(() => {
    const lenis = initLenis();
    return () => {
      lenis.destroy();
    };
  }, []);

  // Listen to browser navigation popstate
  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/checkout') {
        setView('checkout');
      } else {
        setView('home');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const scrollToTop = () => {
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateHome = () => {
    setView('home');
    if (window.location.pathname !== '/') {
      window.history.pushState({}, '', '/');
    }
    scrollToTop();
  };

  const handleSelectProduct = () => {
    setView('product');
    scrollToTop();
  };

  const handleProceedToCheckout = () => {
    setIsCartOpen(false);
    setIsMenuOpen(false);
    setView('checkout');
    if (window.location.pathname !== '/checkout') {
      window.history.pushState({}, '', '/checkout');
    }
    scrollToTop();
  };

  const handleProductAddToCart = (_product = PRODUCTS[0], quantity = 1, size = 'XL') => {
    addToCart(PRODUCTS[0], quantity, size);
    setIsCartOpen(true);
  };

  const handleBuyNow = (_product = PRODUCTS[0], quantity = 1, size = 'XL') => {
    addToCart(PRODUCTS[0], quantity, size);
    handleProceedToCheckout();
  };

  // When on the dedicated /checkout page: render the focused, distraction-free checkout experience
  if (view === 'checkout') {
    return (
      <CheckoutSection
        items={items}
        onReturnToShop={handleNavigateHome}
        onClearCart={clearCart}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* Fixed Header with Top Announcement Bar & Slim Navigation */}
      <Header
        cartCount={totalCount}
        onOpenMenu={() => setIsMenuOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigateHome={handleNavigateHome}
      />

      {/* Main View Flow */}
      {view === 'product' ? (
        <main className="w-full">
          <ProductDetailSection
            product={PRODUCTS[0]}
            onAddToCart={handleProductAddToCart}
            onBuyNow={handleBuyNow}
            onBackToHome={handleNavigateHome}
          />
        </main>
      ) : (
        <main className="w-full">
          {/* Section 0: Full Screen Hero with Animated Typography & Parallax */}
          <HeroSection />

          {/* Section 1: "Explore your signature style" */}
          <SignatureStyleSection />

          {/* Section 2: Single Product Showcase (Clicking card takes client to product page) */}
          <ProductsSection onSelectProduct={handleSelectProduct} />

          {/* Section 3: "Autumn / Winter" High-Contrast Dark Feature */}
          <AutumnWinterSection />

          {/* Section 4: Newsletter Subscription */}
          <NewsletterSection />
        </main>
      )}

      {/* Footer */}
      <FooterSection />

      {/* Navigation Menu Drawer (slides in from left) */}
      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigateHome={handleNavigateHome}
      />

      {/* Cart Drawer (slides in from right with remove/empty behavior) */}
      <CartDrawer
        isOpen={isCartOpen}
        items={items}
        subtotal={subtotal}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={removeItem}
        onUpdateQuantity={updateQuantity}
        onProceedToCheckout={handleProceedToCheckout}
      />
    </div>
  );
}
