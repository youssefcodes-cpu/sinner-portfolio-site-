import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
}) => {
  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group flex flex-col select-none cursor-pointer"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onSelectProduct(product);
        }
      }}
      aria-label={`View ${product.name}`}
    >
      {/* Product Image Holder */}
      <div className="relative aspect-3/4 sm:aspect-4/5 overflow-hidden bg-neutral-100">
        <img
          src={product.image}
          alt={product.altText}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Sale Tag */}
        {product.onSale && (
          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2 py-0.5 text-[10px] tracking-widest uppercase font-medium text-black">
            Sale
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="mt-3 flex items-start justify-between text-xs tracking-wide">
        <div>
          <h3 className="font-normal uppercase text-black group-hover:opacity-70 transition-opacity">
            {product.name}
          </h3>
          <p className="font-light text-neutral-600 mt-0.5">
            $ {product.price.toFixed(2)} {product.currency}
          </p>
        </div>
      </div>
    </div>
  );
};
