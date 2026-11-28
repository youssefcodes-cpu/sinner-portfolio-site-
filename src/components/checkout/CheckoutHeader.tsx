import React from 'react';
import { ASSETS } from '../../lib/constants';

interface CheckoutHeaderProps {
  onReturnToShop: () => void;
}

export const CheckoutHeader: React.FC<CheckoutHeaderProps> = ({ onReturnToShop }) => {
  return (
    <header className="w-full bg-white select-none">
      {/* 1. Top Announcement Bar */}
      <div className="bg-[#000000] border-b border-[#aaaaaa]/40 h-[25px] w-full flex items-center justify-center px-[2.8vw]">
        <p className="text-[#ffffff] text-[10px] tracking-[-0.03em] font-light uppercase text-center font-sans">
          OVER 50 USD FREE SHIPPING
        </p>
      </div>

      {/* 2. Simplified Focused Navbar */}
      <div className="w-full h-[52px] px-[2.8vw] flex items-center justify-between border-b border-black/10">
        {/* Left: Return to Shop */}
        <button
          type="button"
          onClick={onReturnToShop}
          className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-neutral-500 hover:text-black transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          <span>←</span>
          <span className="hidden sm:inline">Return to shop</span>
          <span className="sm:hidden">Shop</span>
        </button>

        {/* Center: Brand Logo */}
        <div className="absolute left-1/2 -translate-x-1/2">
          <button
            type="button"
            onClick={onReturnToShop}
            className="cursor-pointer block"
            aria-label="Sinners home"
          >
            <img
              src={ASSETS.logo}
              alt="SINNERS"
              className="w-[75px] h-auto object-contain block"
            />
          </button>
        </div>

        {/* Right: Security Badge */}
        <div className="flex items-center gap-1.5 text-[10.5px] font-sans uppercase tracking-widest text-neutral-500">
          <svg
            className="w-3.5 h-3.5 text-neutral-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" strokeWidth="1.5" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" strokeWidth="1.5" />
          </svg>
          <span className="hidden sm:inline">Secure Checkout</span>
        </div>
      </div>
    </header>
  );
};
