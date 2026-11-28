import React, { useState } from 'react';
import { getCardBrand } from '../../lib/validation';

/**
 * ARCHITECTURAL NOTICE / PAYMENT INTERFACE:
 * Card data must NEVER be sent to custom backend servers or stored.
 * This PaymentForm component operates behind a strict client-side interface so it can
 * seamlessly be swapped with Stripe Elements or hosted fields when production credentials
 * are configured. All card verification is performed locally.
 */

export interface PaymentFormData {
  cardNumber: string;
  expiryDate: string;
  securityCode: string;
  cardBrand: 'visa' | 'mastercard' | 'amex' | 'unknown';
}

export interface PaymentFormProps {
  value: PaymentFormData;
  onChange: (data: PaymentFormData) => void;
  errors: {
    cardNumber?: string;
    expiryDate?: string;
    securityCode?: string;
  };
  onBlurField: (field: 'cardNumber' | 'expiryDate' | 'securityCode') => void;
  disabled?: boolean;
}

export const PaymentForm: React.FC<PaymentFormProps> = ({
  value,
  onChange,
  errors,
  onBlurField,
  disabled = false,
}) => {
  const cardBrand = getCardBrand(value.cardNumber);

  // Auto-format card numbers: "4242 4242 4242 4242"
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    const formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ');
    const brand = getCardBrand(raw);
    onChange({
      ...value,
      cardNumber: formatted,
      cardBrand: brand,
    });
  };

  // Auto-format expiration: "12 / 28"
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    let formatted = raw;
    if (raw.length >= 2) {
      formatted = `${raw.slice(0, 2)} / ${raw.slice(2)}`;
    }
    onChange({
      ...value,
      expiryDate: formatted,
    });
  };

  // CVC only digits
  const handleCVCChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/\D/g, '').slice(0, cardBrand === 'amex' ? 4 : 3);
    onChange({
      ...value,
      securityCode: raw,
    });
  };

  return (
    <div className="space-y-4">
      {/* Card Number Field */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="cc-number"
            className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000]"
          >
            Card number
          </label>
          {/* Detected brand badge */}
          {cardBrand !== 'unknown' && (
            <span className="text-[10px] font-sans font-medium uppercase tracking-widest text-[#58acad]">
              {cardBrand}
            </span>
          )}
        </div>
        <div className="relative">
          <input
            id="cc-number"
            name="cc-number"
            type="text"
            inputMode="numeric"
            autoComplete="cc-number"
            disabled={disabled}
            value={value.cardNumber}
            onChange={handleCardNumberChange}
            onBlur={() => onBlurField('cardNumber')}
            placeholder="1234 5678 9012 3456"
            aria-invalid={!!errors.cardNumber}
            aria-describedby={errors.cardNumber ? 'cc-number-error' : undefined}
            className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
              errors.cardNumber
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#000000]/30 focus:border-[#000000]'
            }`}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <rect x="2" y="5" width="20" height="14" rx="2" strokeWidth="1.5" />
              <line x1="2" y1="10" x2="22" y2="10" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
        {errors.cardNumber && (
          <p
            id="cc-number-error"
            className="text-[11px] font-sans font-light text-red-600 mt-1"
          >
            {errors.cardNumber}
          </p>
        )}
      </div>

      {/* Expiry & CVC Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Expiry */}
        <div>
          <label
            htmlFor="cc-exp"
            className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
          >
            Expiration date
          </label>
          <input
            id="cc-exp"
            name="cc-exp"
            type="text"
            inputMode="numeric"
            autoComplete="cc-exp"
            disabled={disabled}
            value={value.expiryDate}
            onChange={handleExpiryChange}
            onBlur={() => onBlurField('expiryDate')}
            placeholder="MM / YY"
            aria-invalid={!!errors.expiryDate}
            aria-describedby={errors.expiryDate ? 'cc-exp-error' : undefined}
            className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
              errors.expiryDate
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#000000]/30 focus:border-[#000000]'
            }`}
          />
          {errors.expiryDate && (
            <p
              id="cc-exp-error"
              className="text-[11px] font-sans font-light text-red-600 mt-1"
            >
              {errors.expiryDate}
            </p>
          )}
        </div>

        {/* Security code */}
        <div>
          <label
            htmlFor="cc-csc"
            className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
          >
            Security code
          </label>
          <input
            id="cc-csc"
            name="cc-csc"
            type="text"
            inputMode="numeric"
            autoComplete="cc-csc"
            disabled={disabled}
            value={value.securityCode}
            onChange={handleCVCChange}
            onBlur={() => onBlurField('securityCode')}
            placeholder="CVC"
            aria-invalid={!!errors.securityCode}
            aria-describedby={errors.securityCode ? 'cc-csc-error' : undefined}
            className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
              errors.securityCode
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#000000]/30 focus:border-[#000000]'
            }`}
          />
          {errors.securityCode && (
            <p
              id="cc-csc-error"
              className="text-[11px] font-sans font-light text-red-600 mt-1"
            >
              {errors.securityCode}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
