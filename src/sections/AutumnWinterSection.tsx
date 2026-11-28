import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ASSETS } from '../lib/constants';

gsap.registerPlugin(ScrollTrigger);

export const AutumnWinterSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      if (textRef.current) {
        gsap.fromTo(
          textRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: textRef.current,
              start: 'top 80%',
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="w-full bg-[#141414] text-white py-20 sm:py-28 lg:py-36 px-[2.8vw] border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Editorial Copy */}
        <div ref={textRef} className="lg:col-span-5 space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-[-0.04em] leading-[1.05] text-white">
            Autumn / Winter
          </h2>
          <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-neutral-300 tracking-wide max-w-lg">
            Step into the season in style. Our new Winter Collection blends
            warmth, comfort, and modern design—crafted to keep you cozy without
            compromising on aesthetics. From plush knitwear to statement coats,
            every piece is made to layer, live in, and love.
          </p>
        </div>

        {/* Right High-Impact Image */}
        <div className="lg:col-span-7 overflow-hidden rounded-xs aspect-4/3 sm:aspect-16/10 bg-neutral-900">
          <img
            ref={imageRef}
            src={ASSETS.section3Image}
            alt="Autumn / Winter collection showcase"
            className="w-full h-full object-cover object-center will-change-transform"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
