import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ASSETS } from '../lib/constants';

gsap.registerPlugin(ScrollTrigger);

export const SignatureStyleSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      if (!sectionRef.current) return;

      // Text reveal on scroll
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

      // Image subtle scale on scroll
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.08 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="w-full bg-white py-20 sm:py-28 lg:py-36 px-[2.8vw] border-b border-black/10"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column: Heading and Editorial Description */}
        <div ref={textRef} className="lg:col-span-5 space-y-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-[-0.04em] leading-[1.05] text-black">
            Explore your signature style
          </h2>
          <p className="text-sm sm:text-base md:text-lg font-light leading-relaxed text-neutral-700 tracking-wide max-w-lg">
            The new men’s winter collection blends refined style with comfort,
            introducing pieces that elevate your everyday look.
          </p>
        </div>

        {/* Right Column: Editorial Image Container */}
        <div className="lg:col-span-7 overflow-hidden rounded-xs bg-neutral-100 aspect-4/3 sm:aspect-16/10">
          <img
            ref={imageRef}
            src={ASSETS.section1Image}
            alt="Model exploring signature style collection"
            className="w-full h-full object-cover object-center will-change-transform"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
};
