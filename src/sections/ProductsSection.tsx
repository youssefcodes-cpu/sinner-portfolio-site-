import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ProductCard } from '../components/ProductCard';
import { PRODUCTS } from '../lib/constants';
import { Product } from '../types';

gsap.registerPlugin(ScrollTrigger);

interface ProductsSectionProps {
  onSelectProduct: (product: Product) => void;
}

export const ProductsSection: React.FC<ProductsSectionProps> = ({
  onSelectProduct,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardsGridRef.current) return;

      gsap.fromTo(
        cardsGridRef.current.children,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardsGridRef.current,
            start: 'top 80%',
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="products"
      className="w-full bg-white py-20 sm:py-28 lg:py-36 px-[2.8vw] border-b border-black/10"
    >
      <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-neutral-200 pb-5">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-normal tracking-[-0.04em] text-black">
            Don't miss it
          </h2>
          <span className="text-xs sm:text-sm font-light uppercase tracking-wider text-neutral-600">
            Discount on first order 15%
          </span>
        </div>

        {/* Single Product Showcase */}
        <div
          ref={cardsGridRef}
          className="max-w-[340px] mx-auto sm:mx-0"
        >
          {PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
