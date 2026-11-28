import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ASSETS } from '../lib/constants';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const letterSRef = useRef<HTMLSpanElement>(null);
  const letterARef = useRef<HTMLSpanElement>(null);
  const letterLRef = useRef<HTMLSpanElement>(null);
  const letterERef = useRef<HTMLSpanElement>(null);
  const subtextRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Intro animation for "Sale" letters matching Webflow's outQuart timing
      const letters = [
        letterSRef.current,
        letterARef.current,
        letterLRef.current,
        letterERef.current,
      ];

      gsap.fromTo(
        letters,
        { y: '120%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 1.0,
          stagger: 0.1,
          delay: 0.3,
          ease: 'power4.out',
        }
      );

      gsap.fromTo(
        subtextRef.current,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.7,
          ease: 'power3.out',
        }
      );

      // Scroll parallax effect on hero image
      if (imageRef.current && containerRef.current) {
        gsap.to(imageRef.current, {
          yPercent: 15,
          scale: 1.04,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full h-[100vh] lg:h-[130vh] min-h-[680px] overflow-hidden bg-[#000000] select-none"
    >
      {/* Background Hero Image */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <img
          ref={imageRef}
          src={ASSETS.heroImage}
          alt="Man wearing a winter oversized puffy jacket"
          className="w-full h-full object-cover object-[50%_15%] will-change-transform"
          loading="eager"
        />
        {/* Subtle dark vignette overlay matching original Webflow rendering */}
        <div className="absolute inset-0 bg-[#000000]/10 pointer-events-none" />
      </div>

      {/* Right Edge: LIMITED STOCK Badge */}
      <div className="absolute top-[35%] right-0 z-10">
        <div className="bg-[#58acad] p-[0.4vw] px-[8px] py-[6px] shadow-sm">
          <p className="text-[#ffffff] text-[0.85vw] min-text-[10px] font-sans font-normal leading-[1.15] tracking-[0.02em] uppercase text-center">
            LIMITED
            <br />
            STOCK
          </p>
        </div>
      </div>

      {/* Center-Bottom Hero Typography: "Sale" and "UP TO 70% OFF" */}
      <div className="absolute inset-x-0 bottom-[8%] sm:bottom-[10%] flex flex-col items-center justify-center text-center z-10 pointer-events-none px-4">
        {/* Overflow clip for rising letters */}
        <div className="overflow-hidden">
          <h1 className="text-[#ffffff] text-[20vw] font-sans font-normal leading-[0.9] tracking-[-0.09em] flex justify-center items-baseline drop-shadow-md">
            <span ref={letterSRef} className="inline-block will-change-transform">
              S
            </span>
            <span ref={letterARef} className="inline-block will-change-transform">
              a
            </span>
            <span ref={letterLRef} className="inline-block will-change-transform">
              l
            </span>
            <span ref={letterERef} className="inline-block will-change-transform">
              e
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <div ref={subtextRef} className="mt-2 sm:mt-3">
          <p className="text-[#ffffff] text-[1.4vw] min-text-[14px] font-sans font-normal leading-[1.5] tracking-[-0.03em] uppercase drop-shadow-sm">
            UP TO 70% OFF
          </p>
        </div>
      </div>
    </section>
  );
};
