import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ASSETS } from '../lib/constants';

interface HeaderProps {
  cartCount: number;
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onNavigateHome?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenMenu,
  onOpenCart,
  onNavigateHome,
}) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const logoRef = useRef<HTMLDivElement>(null);
  const searchWrapperRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchIconRef = useRef<HTMLImageElement>(null);
  const closeIconRef = useRef<HTMLSpanElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  // GSAP animation for inline Search Bar open / close
  useEffect(() => {
    const searchWrapper = searchWrapperRef.current;
    const searchIcon = searchIconRef.current;
    const closeIcon = closeIconRef.current;
    const logo = logoRef.current;
    const input = searchInputRef.current;

    if (!searchWrapper || !searchIcon || !closeIcon) return;

    const isMobile = window.innerWidth < 768;

    if (searchOpen) {
      // 1. Search Bar slides in from right to left
      gsap.to(searchWrapper, {
        x: '0%',
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.8,
        ease: 'power4.out',
      });

      // 2. Magnifier slides down
      gsap.to(searchIcon, {
        y: '130%',
        duration: 0.45,
        ease: 'power4.out',
      });

      // 3. Close 'X' icon slides in from top/bottom to 0%
      gsap.fromTo(
        closeIcon,
        { y: '-130%' },
        {
          y: '0%',
          delay: 0.25,
          duration: 0.45,
          ease: 'power4.out',
        }
      );

      // 4. On mobile: fade logo to 0 so search bar has room
      if (isMobile && logo) {
        gsap.to(logo, {
          opacity: 0,
          pointerEvents: 'none',
          duration: 0.35,
          ease: 'power2.out',
        });
      }

      // Auto focus search input
      setTimeout(() => {
        input?.focus();
      }, 350);
    } else {
      // 1. Search Bar slides out to right
      gsap.to(searchWrapper, {
        x: '100%',
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.6,
        ease: 'power4.inOut',
      });

      // 2. Close 'X' icon slides out
      gsap.to(closeIcon, {
        y: '130%',
        duration: 0.35,
        ease: 'power4.in',
      });

      // 3. Magnifier slides back to center
      gsap.fromTo(
        searchIcon,
        { y: '-130%' },
        {
          y: '0%',
          delay: 0.2,
          duration: 0.45,
          ease: 'power4.out',
        }
      );

      // 4. On mobile: fade logo back to 1
      if (logo) {
        gsap.to(logo, {
          opacity: 1,
          pointerEvents: 'auto',
          duration: 0.35,
          ease: 'power2.out',
        });
      }
    }
  }, [searchOpen]);

  // Menu button hover animation (scale 1.1)
  const handleMenuEnter = () => {
    if (menuBtnRef.current) {
      gsap.to(menuBtnRef.current, {
        scale: 1.1,
        duration: 0.25,
        ease: 'power3.out',
      });
    }
  };

  const handleMenuLeave = () => {
    if (menuBtnRef.current) {
      gsap.to(menuBtnRef.current, {
        scale: 1,
        duration: 0.25,
        ease: 'power3.out',
      });
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      alert(`Searching for: ${searchQuery}`);
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-white">
      {/* 1. Top Announcement Bar - 25px */}
      <div className="bg-[#000000] border-b border-[#aaaaaa]/40 h-[25px] w-full flex items-center justify-center px-[2.8vw] select-none">
        <p className="text-[#ffffff] text-[10px] tracking-[-0.03em] font-light uppercase text-center font-sans">
          OVER 50 USD FREE SHIPPING
        </p>
      </div>

      {/* 2. Main Navbar - slim 44px height */}
      <div className="w-full h-[44px] px-[2.8vw] flex items-center justify-between relative bg-[#ffffff] border-b border-[#000000]/10 select-none overflow-hidden">
        {/* Left: Menu Hamburger Trigger */}
        <div className="flex items-center z-10">
          <button
            ref={menuBtnRef}
            onClick={onOpenMenu}
            onMouseEnter={handleMenuEnter}
            onMouseLeave={handleMenuLeave}
            aria-label="Open menu"
            className="flex flex-col justify-between w-[18px] h-[11px] cursor-pointer focus:outline-none transition-transform"
          >
            <span className="w-full h-[1.2px] bg-[#000000] block"></span>
            <span className="w-full h-[1.2px] bg-[#000000] block"></span>
            <span className="w-full h-[1.2px] bg-[#000000] block"></span>
          </button>
        </div>

        {/* Center: SINNERS Brand Logo (animates opacity on mobile when search active) */}
        <div
          ref={logoRef}
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-auto transition-opacity"
        >
          <a
            href="/"
            onClick={handleLogoClick}
            aria-label="Sinners home"
            className="block cursor-pointer"
          >
            <img
              src={ASSETS.logo}
              alt="SINNERS"
              className="w-[70px] sm:w-[75px] h-auto object-contain block"
            />
          </a>
        </div>

        {/* Right Section: Inline Animated Search Bar + Search/Close Toggle + Cart */}
        <div className="flex items-center justify-end z-10 h-full relative">
          {/* Animated Search Bar Wrapper */}
          <div
            ref={searchWrapperRef}
            style={{ transform: 'translateX(100%)', opacity: 0 }}
            className="pointer-events-none flex items-center mr-2 md:mr-3 w-[160px] sm:w-[200px] md:w-[220px]"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="w-full flex items-center border-b border-[#000000]/80 pb-0.5"
            >
              <input
                ref={searchInputRef}
                type="search"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-[11.5px] font-sans font-light tracking-[0.02em] text-[#000000] placeholder:text-[#999999] outline-none bg-transparent"
              />
            </form>
          </div>

          <div className="flex items-center gap-[16px]">
            {/* Search Toggle Icon Button (Magnifier flips with Close X) */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label={searchOpen ? 'Close search' : 'Open search'}
              className="w-[18px] h-[18px] relative overflow-hidden flex items-center justify-center cursor-pointer hover:opacity-70 transition-opacity focus:outline-none"
            >
              {/* Magnifier Glass Icon */}
              <img
                ref={searchIconRef}
                src="https://cdn.prod.website-files.com/6811f131ef67f37163a78298/68f0bbcc979fefc65f402f8e_icons8-search-500.png"
                alt="Search"
                className="w-[15px] h-[15px] object-contain block absolute top-[1.5px] left-[1.5px]"
              />

              {/* Close 'X' Icon */}
              <span
                ref={closeIconRef}
                style={{ transform: 'translateY(130%)' }}
                className="w-[15px] h-[15px] absolute inset-0 flex items-center justify-center text-[#000000]"
              >
                <svg
                  className="w-[13px] h-[13px]"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <line x1="2" y1="2" x2="14" y2="14" />
                  <line x1="14" y1="2" x2="2" y2="14" />
                </svg>
              </span>
            </button>

            {/* Shopping Cart Button */}
            <button
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="flex items-center gap-[4px] cursor-pointer hover:opacity-70 transition-opacity relative focus:outline-none"
            >
              <img
                src="https://cdn.prod.website-files.com/6811f131ef67f37163a78298/68f0bf28b3cce8cef26b8483_icons8-cart-100.png"
                alt="Cart"
                className="w-[18px] h-[18px] object-contain block"
              />
              {cartCount > 0 && (
                <span className="text-[10px] font-sans font-normal text-[#000000] tracking-tight">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
