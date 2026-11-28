import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ASSETS } from '../lib/constants';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateHome?: () => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onNavigateHome,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const secondaryLinksRef = useRef<HTMLDivElement>(null);
  const tealLineRef = useRef<HTMLDivElement>(null);
  const addressRef = useRef<HTMLParagraphElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);
  const closeLettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleAnimatedClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // GSAP animation matching Webflow IX2 exact actions
  useEffect(() => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;
    const tealLine = tealLineRef.current;
    const address = addressRef.current;
    const curtain = curtainRef.current;

    if (!panel || !overlay) return;

    if (isOpen) {
      document.body.style.overflow = 'hidden';

      // 1. Overlay Fade In
      gsap.to(overlay, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.45,
        ease: 'power2.out',
      });

      // 2. Panel Slide In from Left
      gsap.fromTo(
        panel,
        { x: '-100%' },
        {
          x: '0%',
          duration: 0.55,
          ease: 'power4.out',
        }
      );

      // 3. Category Links Stagger
      if (linksRef.current) {
        gsap.fromTo(
          linksRef.current.children,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            delay: 0.2,
            ease: 'power3.out',
          }
        );
      }

      // 4. Secondary Page Links Stagger
      if (secondaryLinksRef.current) {
        gsap.fromTo(
          secondaryLinksRef.current.children,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            delay: 0.35,
            ease: 'power3.out',
          }
        );
      }

      // 5. Teal Accent Line Expand
      if (tealLine) {
        gsap.fromTo(
          tealLine,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 1.1,
            delay: 0.4,
            ease: 'power4.out',
          }
        );
      }

      // 6. Address Paragraph Reveal from Bottom
      if (address) {
        gsap.fromTo(
          address,
          { y: '100%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.9,
            delay: 0.5,
            ease: 'power2.out',
          }
        );
      }

      // 7. Image Curtain Reveal (Slides Upward to uncover model photo)
      if (curtain) {
        gsap.fromTo(
          curtain,
          { y: '0%' },
          {
            y: '-100%',
            duration: 0.85,
            delay: 0.45,
            ease: 'power4.out',
          }
        );
      }
    } else {
      document.body.style.overflow = '';

      // Reset / Close
      gsap.to(panel, {
        x: '-100%',
        duration: 0.4,
        ease: 'power3.in',
      });

      gsap.to(overlay, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.35,
        ease: 'power2.in',
      });

      // Reset curtain
      if (curtain) {
        gsap.set(curtain, { y: '0%' });
      }
    }
  }, [isOpen]);

  const handleAnimatedClose = () => {
    const overlay = overlayRef.current;
    const panel = panelRef.current;

    if (panel && overlay) {
      document.body.style.overflow = '';
      gsap.to(panel, {
        x: '-100%',
        duration: 0.4,
        ease: 'power3.in',
      });
      gsap.to(overlay, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.35,
        ease: 'power2.in',
        onComplete: onClose,
      });
    } else {
      onClose();
    }
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    handleAnimatedClose();
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  // Close button hover animation: staggered letter dance
  const handleCloseHover = () => {
    const validLetters = closeLettersRef.current.filter((el): el is HTMLSpanElement => el !== null);
    if (validLetters.length > 0) {
      gsap.timeline()
        .to(validLetters, {
          y: -4,
          duration: 0.15,
          stagger: 0.03,
          ease: 'power2.out',
        })
        .to(validLetters, {
          y: 0,
          duration: 0.2,
          stagger: 0.03,
          ease: 'power2.inOut',
        });
    }
  };

  return (
    <div
      ref={overlayRef}
      style={{ opacity: 0, pointerEvents: 'none' }}
      className="fixed inset-0 z-50 bg-[#ffffffd9] transition-opacity duration-300 flex"
      onClick={handleAnimatedClose}
    >
      {/* Left 50% (Desktop) / 100% (Mobile) White Menu Panel */}
      <div
        ref={panelRef}
        style={{ transform: 'translateX(-100%)' }}
        onClick={(e) => e.stopPropagation()}
        className="w-full md:w-1/2 h-full bg-[#ffffff] px-[2.8vw] py-6 sm:py-8 flex flex-col justify-between overflow-y-auto relative select-none border-r border-[#000000]/10"
      >
        {/* Top: Close Button */}
        <div className="w-full flex justify-end items-center">
          <button
            onClick={handleAnimatedClose}
            onMouseEnter={handleCloseHover}
            className="text-[11px] font-sans font-light tracking-[0.18em] uppercase text-[#000000] cursor-pointer p-1.5 focus:outline-none inline-flex items-center"
            aria-label="Close menu"
          >
            {'CLOSE'.split('').map((char, i) => (
              <span
                key={i}
                ref={(el) => {
                  closeLettersRef.current[i] = el;
                }}
                className="inline-block transition-transform will-change-transform"
              >
                {char}
              </span>
            ))}
          </button>
        </div>

        {/* Middle: Links + Address */}
        <div className="my-auto relative pt-3 pb-6">
          {/* Top Right Address (Hidden on very narrow mobile, visible sm+) */}
          <div className="hidden sm:block absolute top-0 right-0 w-[190px] text-right overflow-hidden">
            <p
              ref={addressRef}
              className="text-[#7e7e7e] text-[10.5px] font-sans font-light leading-[1.45] tracking-normal will-change-transform"
            >
              123 Main Street, New York, 116 E Main Street,
              <br />
              NY 10001, USA
            </p>
          </div>

          {/* Navigation Categories & Pages */}
          <div className="space-y-4 max-w-[280px]">
            {/* 1. Category Links */}
            <div ref={linksRef} className="space-y-2.5">
              <div>
                <a
                  href="#products"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  T-shirts
                </a>
              </div>
              <div>
                <a
                  href="#products"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  Sweatshirts
                </a>
              </div>
              <div>
                <a
                  href="#products"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  Tracksuits
                </a>
              </div>
            </div>

            {/* Teal Accent Divider Line */}
            <div
              ref={tealLineRef}
              className="w-full h-[0.7px] bg-[#58acad] my-3 origin-left will-change-transform"
            ></div>

            {/* 2. Sub-Pages */}
            <div ref={secondaryLinksRef} className="space-y-2.5">
              <div>
                <a
                  href="/"
                  onClick={handleHomeClick}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Home</span>
                  <span className="text-[#58acad]">/</span>
                </a>
              </div>
              <div>
                <a
                  href="#about"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  About
                </a>
              </div>
              <div>
                <a
                  href="#customer-care"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  Customer care
                </a>
              </div>
              <div>
                <a
                  href="#stores"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  Stores
                </a>
              </div>
              <div>
                <a
                  href="#blog"
                  onClick={handleAnimatedClose}
                  className="text-[11px] sm:text-[12px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
                >
                  Blog
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: Social Links (Left) + Model Photo with Curtain Reveal (Right) */}
        <div className="flex items-end justify-between pt-6 border-t border-[#000000]/10">
          {/* Social Links */}
          <div className="space-y-2">
            <div>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] sm:text-[11px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
              >
                Linkedin
              </a>
            </div>
            <div>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] sm:text-[11px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
              >
                Twitter
              </a>
            </div>
            <div>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] sm:text-[11px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
              >
                Facebook
              </a>
            </div>
            <div>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="text-[10.5px] sm:text-[11px] font-sans font-normal uppercase tracking-[0.18em] text-[#000000] hover:opacity-50 transition-opacity block"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Model Preview Image with Animated Curtain Wipe */}
          <div className="w-[160px] sm:w-[200px] md:w-[220px] aspect-4/5 overflow-hidden bg-neutral-100 relative shadow-sm">
            <img
              src={ASSETS.menuImage}
              alt="Sinners collection preview"
              className="w-full h-full object-cover object-center"
            />
            {/* White Curtain Reveal Mask (.menu-canva) */}
            <div
              ref={curtainRef}
              className="absolute inset-0 bg-[#ffffff] pointer-events-none will-change-transform z-10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
