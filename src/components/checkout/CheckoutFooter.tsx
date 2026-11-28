import React from 'react';

export const CheckoutFooter: React.FC = () => {
  return (
    <footer className="w-full bg-[#f8f9fa] border-t border-black/10 py-8 px-[2.8vw] text-xs font-sans text-neutral-500">
      <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        {/* Left: Copyright */}
        <p className="text-[11px] font-light tracking-wide">
          © {new Date().getFullYear()} Sinners Worldwide. All rights reserved.
        </p>

        {/* Right: Policy Links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10.5px] uppercase tracking-wider font-light">
          <a href="#refund" className="hover:text-black transition-colors">
            Refund policy
          </a>
          <a href="#shipping" className="hover:text-black transition-colors">
            Shipping policy
          </a>
          <a href="#privacy" className="hover:text-black transition-colors">
            Privacy policy
          </a>
          <a href="#terms" className="hover:text-black transition-colors">
            Terms of service
          </a>
        </div>
      </div>
    </footer>
  );
};
