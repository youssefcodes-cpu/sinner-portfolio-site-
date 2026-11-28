import React, { useState } from 'react';
import { CartItem } from '../../types';
import { formatCents } from '../../lib/money';

interface OrderSummaryProps {
  items: CartItem[];
  subtotalCents: number;
  shippingCents: number;
  discountCents: number;
  appliedDiscountCode: string | null;
  onApplyDiscount: (code: string) => boolean;
  onRemoveDiscount: () => void;
  isSubmitting?: boolean;
  onPlaceOrder?: () => void;
  hideSubmitButton?: boolean;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  items,
  subtotalCents,
  shippingCents,
  discountCents,
  appliedDiscountCode,
  onApplyDiscount,
  onRemoveDiscount,
  isSubmitting = false,
  onPlaceOrder,
  hideSubmitButton = false,
}) => {
  const [discountInput, setDiscountInput] = useState('');
  const [discountError, setDiscountError] = useState<string | null>(null);

  const totalCents = Math.max(0, subtotalCents + shippingCents - discountCents);

  // Free shipping threshold = $50.00 USD (5000 cents)
  const freeShippingThresholdCents = 5000;
  const awayFromFreeShipping = Math.max(0, freeShippingThresholdCents - subtotalCents);
  const freeShippingProgress = Math.min(100, Math.round((subtotalCents / freeShippingThresholdCents) * 100));

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setDiscountError(null);
    if (!discountInput.trim()) return;

    const success = onApplyDiscount(discountInput.trim());
    if (success) {
      setDiscountInput('');
    } else {
      setDiscountError('Enter a valid discount code (try SINNERS15)');
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Items in Order */}
      <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
        {items.map((item, idx) => {
          const itemTotalCents = Math.round(item.product.price * 100) * item.quantity;
          return (
            <div
              key={`${item.product.id}-${item.size || 'std'}-${idx}`}
              className="flex items-start justify-between gap-4 py-2 border-b border-black/5 last:border-b-0"
            >
              {/* Product Thumbnail */}
              <div className="w-16 h-20 bg-neutral-100 shrink-0 overflow-hidden relative border border-black/5">
                <img
                  src={item.product.image}
                  alt={item.product.altText}
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute top-1 right-1 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-sans font-light">
                  {item.quantity}
                </span>
              </div>

              {/* Title & Size */}
              <div className="flex-1 min-w-0 pr-2">
                <h3 className="text-xs font-sans font-normal uppercase tracking-wider text-black truncate">
                  {item.product.name}
                </h3>
                {item.size && (
                  <p className="text-[10px] font-sans font-light uppercase tracking-widest text-neutral-500 mt-0.5">
                    Size: {item.size}
                  </p>
                )}
                <p className="text-[10.5px] font-sans font-light text-neutral-400 mt-1">
                  Qty: {item.quantity}
                </p>
              </div>

              {/* Price */}
              <div className="shrink-0 text-right">
                <span className="text-xs font-sans font-normal text-black tracking-wide">
                  {formatCents(itemTotalCents)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Free Shipping Progress Line */}
      <div className="p-3 bg-neutral-50 border border-black/5 space-y-1.5">
        <div className="flex items-center justify-between text-[10.5px] font-sans uppercase tracking-wider text-neutral-600">
          <span>
            {awayFromFreeShipping > 0
              ? `${formatCents(awayFromFreeShipping)} away from free shipping`
              : 'You qualify for free shipping'}
          </span>
          <span className="font-medium text-black">{freeShippingProgress}%</span>
        </div>
        <div className="w-full h-[2px] bg-neutral-200 overflow-hidden">
          <div
            className="h-full bg-[#58acad] transition-all duration-500"
            style={{ width: `${freeShippingProgress}%` }}
          />
        </div>
      </div>

      {/* 3. Discount Code Input / Applied State */}
      <div className="pt-2">
        {appliedDiscountCode ? (
          <div className="flex items-center justify-between p-2.5 bg-neutral-50 border border-black/10">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-sans font-medium uppercase tracking-widest bg-black text-white px-2 py-0.5">
                {appliedDiscountCode}
              </span>
              <span className="text-[11px] font-sans text-neutral-600">
                15% off applied
              </span>
            </div>
            <button
              type="button"
              onClick={onRemoveDiscount}
              className="text-[10px] font-sans uppercase tracking-wider text-neutral-500 hover:text-black cursor-pointer underline"
            >
              Remove
            </button>
          </div>
        ) : (
          <form onSubmit={handleApply} className="space-y-1.5">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Discount code (e.g. SINNERS15)"
                value={discountInput}
                onChange={(e) => setDiscountInput(e.target.value)}
                className="flex-1 h-10 px-3 border border-black/30 focus:border-black text-xs font-sans font-light uppercase outline-none bg-transparent"
              />
              <button
                type="submit"
                className="h-10 px-4 border border-black text-[11px] font-sans uppercase tracking-widest hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {discountError && (
              <p className="text-[10.5px] font-sans font-light text-red-600">
                {discountError}
              </p>
            )}
          </form>
        )}
      </div>

      {/* 4. Subtotal, Shipping, Discount, Total breakdown */}
      <div className="space-y-2.5 pt-4 border-t border-black/10 text-xs font-sans">
        <div className="flex items-center justify-between text-neutral-600 font-light">
          <span>Subtotal</span>
          <span className="text-black font-normal">{formatCents(subtotalCents)}</span>
        </div>

        <div className="flex items-center justify-between text-neutral-600 font-light">
          <span>Shipping</span>
          <span className="text-black font-normal">
            {shippingCents === 0 ? 'Free' : formatCents(shippingCents)}
          </span>
        </div>

        {discountCents > 0 && (
          <div className="flex items-center justify-between text-[#58acad] font-normal">
            <span>Discount (15%)</span>
            <span>-{formatCents(discountCents)}</span>
          </div>
        )}

        <div className="flex items-center justify-between pt-3 border-t border-black/10 text-sm font-normal">
          <span className="uppercase tracking-wider">Total</span>
          <span className="text-base font-medium tracking-tight text-black" aria-live="polite">
            {formatCents(totalCents)}
          </span>
        </div>
      </div>

      {/* 5. Desktop Place Order Action */}
      {!hideSubmitButton && onPlaceOrder && (
        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={onPlaceOrder}
            disabled={isSubmitting}
            className="w-full h-12 bg-black text-white hover:bg-neutral-800 transition-colors text-xs font-medium tracking-[0.15em] uppercase cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                <span>Processing order...</span>
              </>
            ) : (
              <span>Place Order · {formatCents(totalCents)}</span>
            )}
          </button>

          {/* Quiet trust line */}
          <p className="text-[10px] font-sans font-light uppercase tracking-wider text-neutral-400 text-center">
            Secure 256-bit encryption · Easy returns within 30 days
          </p>
        </div>
      )}
    </div>
  );
};
