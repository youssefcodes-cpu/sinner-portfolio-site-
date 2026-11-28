import React from 'react';
import { ASSETS } from '../lib/constants';

export const FooterSection: React.FC = () => {
  return (
    <footer className="w-full bg-[#667883] text-white py-16 sm:py-24 px-[2.8vw]">
      <div className="max-w-[1440px] mx-auto space-y-16">
        {/* Giant Footer Logo Banner */}
        <div className="w-full overflow-hidden border-b border-white/20 pb-10">
          <img
            src={ASSETS.footerLogo}
            alt="Sinners"
            className="w-full h-auto max-h-[140px] sm:max-h-[200px] object-contain object-left filter brightness-0 invert"
          />
        </div>

        {/* 4 Footer Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-xs tracking-wider font-light">
          {/* Col 1: Address & Contact */}
          <div className="space-y-4 text-neutral-200">
            <div>
              <p>123 Main Street, New York,</p>
              <p>116 E Main Street,</p>
              <p>NY 10001, USA</p>
            </div>
            <div>
              <p>United States</p>
              <p>Of America</p>
            </div>
            <div className="pt-2">
              <p className="text-white/60">Need Assistance</p>
              <a
                href="mailto:info@sinners.com"
                className="text-white underline hover:opacity-75 transition-opacity"
              >
                info@sinners.com
              </a>
            </div>
          </div>

          {/* Col 2: Categories */}
          <div className="space-y-3">
            <h4 className="text-white uppercase font-medium tracking-widest text-[11px] mb-4">
              Categories
            </h4>
            <ul className="space-y-2 text-neutral-200">
              <li>
                <a href="/" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About
                </a>
              </li>
              <li>
                <a
                  href="#customer-care"
                  className="hover:text-white transition-colors"
                >
                  Customer care
                </a>
              </li>
              <li>
                <a
                  href="#stores"
                  className="hover:text-white transition-colors"
                >
                  Stores
                </a>
              </li>
              <li>
                <a href="#blog" className="hover:text-white transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="#terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#privacy"
                  className="hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Support */}
          <div className="space-y-3">
            <h4 className="text-white uppercase font-medium tracking-widest text-[11px] mb-4">
              Support
            </h4>
            <ul className="space-y-2 text-neutral-200">
              <li>
                <a
                  href="#styleguide"
                  className="hover:text-white transition-colors"
                >
                  Style Guide
                </a>
              </li>
              <li>
                <a
                  href="#licence"
                  className="hover:text-white transition-colors"
                >
                  Licence
                </a>
              </li>
              <li>
                <a
                  href="#changelog"
                  className="hover:text-white transition-colors"
                >
                  Change log
                </a>
              </li>
              <li>
                <a
                  href="#userguide"
                  className="hover:text-white transition-colors"
                >
                  User Guide
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Payment Badges & Credits */}
          <div className="space-y-4 text-neutral-200">
            <h4 className="text-white uppercase font-medium tracking-widest text-[11px] mb-4">
              Payments
            </h4>
            <div className="flex flex-wrap gap-2 text-[10px] tracking-widest uppercase">
              <span className="border border-white/30 px-2 py-1">Visa</span>
              <span className="border border-white/30 px-2 py-1">Mastercard</span>
              <span className="border border-white/30 px-2 py-1">Amex</span>
              <span className="border border-white/30 px-2 py-1">Apple Pay</span>
            </div>
            <div className="pt-6 text-[11px] text-white/70">
              <p>© Sinners Worldwide.</p>
              <p className="mt-1">All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
