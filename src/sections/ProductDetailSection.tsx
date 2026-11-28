import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailSectionProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number, size: string) => void;
  onBuyNow?: (product: Product, quantity: number, size: string) => void;
  onBackToHome?: () => void;
}

export const ProductDetailSection: React.FC<ProductDetailSectionProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onBackToHome,
}) => {
  const [selectedSize, setSelectedSize] = useState<string>('XL');
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdding, setIsAdding] = useState(false);

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);
    setTimeout(() => {
      onAddToCart(product, quantity, selectedSize);
      setIsAdding(false);
    }, 350);
  };

  return (
    <div className="w-full bg-[#ffffff] select-none pt-[69px]">
      {/* 1. Teal Header Banner matching Webflow product-hero-section */}
      <div className="w-full bg-[#4b96a3] h-[140px] sm:h-[160px] md:h-[22vh]"></div>

      {/* 2. Main Product Section */}
      <section className="w-full py-12 sm:py-16 md:py-24 px-[2.8vw]">
        <div className="max-w-[1300px] mx-auto">
          {/* Breadcrumb / Back Navigation */}
          {onBackToHome && (
            <button
              onClick={onBackToHome}
              className="mb-8 text-[11px] font-sans font-light uppercase tracking-[0.15em] text-neutral-500 hover:text-black transition-colors flex items-center gap-2 cursor-pointer"
            >
              <span>← Back to Collection</span>
            </button>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-start">
            {/* Left Column: Product Photography */}
            <div className="w-full bg-neutral-50 overflow-hidden aspect-3/4 max-w-[560px]">
              <img
                src={product.image}
                alt={product.altText}
                className="w-full h-full object-cover object-center"
                loading="eager"
              />
            </div>

            {/* Right Column: Information & Add to Cart Form */}
            <div className="flex flex-col gap-6 md:gap-8 max-w-[520px]">
              {/* Title & Price */}
              <div className="space-y-3">
                <h1 className="text-xl sm:text-2xl md:text-3xl font-sans font-normal uppercase tracking-wider text-[#000000]">
                  {product.name}
                </h1>
                <p className="text-sm sm:text-base font-sans font-light tracking-wide text-[#000000]">
                  $ {product.price.toFixed(2)} {product.currency}
                </p>
              </div>

              {/* Divider Line */}
              <div className="w-full h-[0.5px] bg-[#000000]"></div>

              {/* Description */}
              <div>
                <p className="text-[11px] font-sans font-light uppercase tracking-wider text-[#000000]">
                  {product.altText}
                </p>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`w-9 h-9 sm:w-10 sm:h-10 text-[11px] font-sans uppercase flex items-center justify-center transition-colors cursor-pointer border ${
                        selectedSize === size
                          ? 'border-[#000000] bg-[#000000] text-[#ffffff]'
                          : 'border-[#000000]/60 bg-transparent text-[#000000] hover:border-[#000000]'
                      }`}
                      aria-label={`Select size ${size}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Cart Form */}
              <form onSubmit={handleAdd} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-sans font-light uppercase tracking-wider text-[#000000] block">
                    Quantity
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="99"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-16 h-10 border border-[#000000]/70 px-2 text-center text-xs font-sans outline-none focus:border-[#000000]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="submit"
                    disabled={isAdding}
                    className="flex-1 h-11 border border-[#000000] text-[11px] font-sans font-normal uppercase tracking-[0.15em] text-[#000000] hover:bg-[#000000] hover:text-[#ffffff] transition-all cursor-pointer flex items-center justify-center"
                  >
                    {isAdding ? 'Adding to cart...' : 'Add to Cart'}
                  </button>

                  {onBuyNow && (
                    <button
                      type="button"
                      onClick={() => onBuyNow(product, quantity, selectedSize)}
                      className="flex-1 h-11 bg-black text-white hover:bg-neutral-800 transition-colors text-[11px] font-sans font-normal uppercase tracking-[0.15em] cursor-pointer flex items-center justify-center"
                    >
                      Buy now
                    </button>
                  )}
                </div>
              </form>

              {/* Divider Line */}
              <div className="w-full h-[0.5px] bg-[#000000]"></div>

              {/* Return Policy Notice */}
              <p className="text-[11px] font-sans font-light uppercase tracking-wider text-[#000000]">
                Easy returns within 30 days of purchase.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
