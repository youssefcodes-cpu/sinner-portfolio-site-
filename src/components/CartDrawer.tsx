import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  subtotal: number;
  onClose: () => void;
  onRemoveItem: (productId: string, size?: string) => void;
  onUpdateQuantity: (productId: string, quantity: number, size?: string) => void;
  onProceedToCheckout?: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  subtotal,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
  onProceedToCheckout,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // GSAP animation on open / close
  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;

    if (!panel || !overlay) return;

    if (isOpen) {
      document.body.style.overflow = 'hidden';

      gsap.to(overlay, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.35,
        ease: 'power2.out',
      });

      gsap.fromTo(
        panel,
        { x: '100%' },
        {
          x: '0%',
          duration: 0.5,
          ease: 'power3.out',
        }
      );
    } else {
      document.body.style.overflow = '';

      gsap.to(panel, {
        x: '100%',
        duration: 0.4,
        ease: 'power3.in',
      });

      gsap.to(overlay, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
        ease: 'power2.in',
      });
    }
  }, [isOpen]);

  const handleCheckout = () => {
    onClose();
    if (onProceedToCheckout) {
      onProceedToCheckout();
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs opacity-0 pointer-events-none transition-opacity duration-300 flex justify-end"
      onClick={onClose}
    >
      {/* Sliding Cart Panel */}
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:w-[420px] md:w-[450px] h-full bg-white text-black flex flex-col justify-between shadow-2xl relative"
      >
        {/* Top Header */}
        <div className="p-6 sm:p-8 flex items-center justify-between border-b border-neutral-100">
          <h2 className="text-sm font-medium tracking-[0.15em] uppercase text-black">
            YOUR CART
          </h2>
          <button
            onClick={onClose}
            className="p-1 hover:opacity-50 transition-opacity cursor-pointer text-neutral-600 hover:text-black"
            aria-label="Close cart"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Cart Items List or Empty State */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6"
        >
          {items.length === 0 ? (
            <div className="h-full flex items-center justify-center py-20">
              <p className="text-xs tracking-[0.2em] uppercase text-neutral-400 font-light text-center">
                YOUR CART IS EMPTY
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.product.id}-${item.size || 'default'}-${idx}`}
                className="flex items-start justify-between gap-4 pb-6 border-b border-neutral-100 transition-all duration-300"
              >
                {/* Thumbnail Image */}
                <div className="w-16 h-20 sm:w-20 sm:h-24 bg-neutral-50 shrink-0 overflow-hidden">
                  <img
                    src={item.product.image}
                    alt={item.product.altText}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Info & Remove */}
                <div className="flex-1 min-w-0 pr-2">
                  <h3 className="text-xs uppercase font-medium tracking-wide text-neutral-900 truncate">
                    {item.product.name}
                  </h3>
                  {item.size && (
                    <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-normal mt-0.5">
                      Size: {item.size}
                    </p>
                  )}
                  <p className="text-xs text-neutral-600 font-light mt-1">
                    $ {item.product.price.toFixed(2)} USD
                  </p>
                  <button
                    onClick={() => onRemoveItem(item.product.id, item.size)}
                    className="text-[10px] tracking-wider uppercase text-neutral-400 hover:text-black transition-colors mt-2 block cursor-pointer"
                  >
                    REMOVE
                  </button>
                </div>

                {/* Quantity Box */}
                <div className="shrink-0 flex items-center">
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={item.quantity}
                    onChange={(e) =>
                      onUpdateQuantity(
                        item.product.id,
                        parseInt(e.target.value) || 1,
                        item.size
                      )
                    }
                    className="w-12 h-10 border border-neutral-200 text-center text-xs outline-none focus:border-black font-light"
                    aria-label={`Quantity for ${item.product.name}`}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Subtotal & Checkout Button */}
        {items.length > 0 && (
          <div className="p-6 sm:p-8 border-t border-neutral-200 bg-neutral-50/50 space-y-4">
            <div className="flex items-center justify-between text-xs tracking-wider uppercase">
              <span className="font-light text-neutral-500">SUBTOTAL</span>
              <span className="font-medium text-black">
                $ {subtotal.toFixed(2)} USD
              </span>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-black text-white hover:bg-neutral-800 transition-colors py-3.5 px-4 text-xs font-medium tracking-[0.15em] uppercase cursor-pointer"
            >
              CONTINUE TO CHECKOUT
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
