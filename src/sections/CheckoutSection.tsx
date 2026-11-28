import React, { useState, useRef } from 'react';
import { CartItem, Address, ShippingMethod, Order } from '../types';
import { CheckoutHeader } from '../components/checkout/CheckoutHeader';
import { CheckoutFooter } from '../components/checkout/CheckoutFooter';
import { OrderSummary } from '../components/checkout/OrderSummary';
import { PaymentForm, PaymentFormData } from '../components/checkout/PaymentForm';
import { OrderConfirmation } from '../components/checkout/OrderConfirmation';
import { formatCents, dollarsToCents } from '../lib/money';
import {
  isValidEmail,
  isValidPostalCode,
  isValidCardNumber,
  isValidExpiry,
  isValidCVC,
} from '../lib/validation';

interface CheckoutSectionProps {
  items: CartItem[];
  onReturnToShop: () => void;
  onClearCart: () => void;
}

export const CheckoutSection: React.FC<CheckoutSectionProps> = ({
  items,
  onReturnToShop,
  onClearCart,
}) => {
  // 1. Customer Info
  const [email, setEmail] = useState('');

  // 2. Shipping Address
  const [shippingAddress, setShippingAddress] = useState<Address>({
    fullName: '',
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });

  // 3. Billing Address
  const [billingSameAsShipping, setBillingSameAsShipping] = useState(true);
  const [billingAddress, setBillingAddress] = useState<Address>({
    fullName: '',
    streetAddress: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'United States',
  });

  // 4. Shipping Method Selection
  const [selectedShippingMethodId, setSelectedShippingMethodId] = useState<string>('standard');

  // 5. Payment details (Mock element interface)
  const [paymentData, setPaymentData] = useState<PaymentFormData>({
    cardNumber: '',
    expiryDate: '',
    securityCode: '',
    cardBrand: 'unknown',
  });

  // 6. Discount code state
  const [appliedDiscountCode, setAppliedDiscountCode] = useState<string | null>(null);

  // 7. Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // 8. Processing & Order Completion State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  // 9. Mobile Order Summary Collapsible
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  // References for focusing invalid inputs on submit
  const inputRefs = useRef<Record<string, HTMLInputElement | HTMLSelectElement | null>>({});

  const setRef = (field: string) => (el: HTMLInputElement | HTMLSelectElement | null) => {
    inputRefs.current[field] = el;
  };

  // Price computations in integer cents
  const subtotalCents = items.reduce(
    (sum, item) => sum + dollarsToCents(item.product.price) * item.quantity,
    0
  );

  // Free shipping threshold = $50.00 USD (5000 cents)
  const qualifiesForFreeShipping = subtotalCents >= 5000;
  const standardShippingCostCents = qualifiesForFreeShipping ? 0 : 1000; // $10.00 USD or Free
  const expressShippingCostCents = 2500; // $25.00 USD

  const shippingMethods: ShippingMethod[] = [
    {
      id: 'standard',
      name: 'Standard Delivery',
      description: '3–5 business days',
      priceCents: standardShippingCostCents,
    },
    {
      id: 'express',
      name: 'Express Courier',
      description: '1–2 business days',
      priceCents: expressShippingCostCents,
    },
  ];

  // Address completeness check for revealing shipping methods
  const isAddressReadyForShipping =
    shippingAddress.fullName.trim().length > 1 &&
    shippingAddress.streetAddress.trim().length > 3 &&
    shippingAddress.city.trim().length > 1 &&
    shippingAddress.postalCode.trim().length > 2;

  const currentShippingMethod =
    shippingMethods.find((m) => m.id === selectedShippingMethodId) || shippingMethods[0];
  const shippingCents = isAddressReadyForShipping ? currentShippingMethod.priceCents : standardShippingCostCents;

  // Discount computation (15% promo code)
  const discountCents = appliedDiscountCode ? Math.round(subtotalCents * 0.15) : 0;
  const totalCents = Math.max(0, subtotalCents + shippingCents - discountCents);

  // Discount code application handler
  const handleApplyDiscount = (code: string): boolean => {
    const sanitized = code.trim().toUpperCase();
    if (sanitized === 'SINNERS15' || sanitized === 'FIRST15' || sanitized === 'DISCOUNT15') {
      setAppliedDiscountCode(sanitized);
      return true;
    }
    return false;
  };

  const handleRemoveDiscount = () => {
    setAppliedDiscountCode(null);
  };

  // Field validation helper
  const validateField = (field: string, val: string): string => {
    switch (field) {
      case 'email':
        if (!val.trim()) return 'Email is required';
        if (!isValidEmail(val)) return 'Enter a valid email address';
        return '';
      case 'fullName':
        if (!val.trim()) return 'Full name is required';
        return '';
      case 'streetAddress':
        if (!val.trim()) return 'Address is required';
        return '';
      case 'city':
        if (!val.trim()) return 'City is required';
        return '';
      case 'postalCode':
        if (!val.trim()) return 'ZIP / Postal code is required';
        if (!isValidPostalCode(val, shippingAddress.country)) return 'Enter a valid postal code';
        return '';
      case 'cardNumber':
        if (!val.trim()) return 'Card number is required';
        if (!isValidCardNumber(val)) return 'Enter a valid card number';
        return '';
      case 'expiryDate':
        if (!val.trim()) return 'Expiration date is required';
        if (!isValidExpiry(val)) return 'Enter a valid date (MM/YY)';
        return '';
      case 'securityCode':
        if (!val.trim()) return 'Security code is required';
        if (!isValidCVC(val, paymentData.cardBrand)) return 'Invalid CVC';
        return '';
      case 'billingFullName':
        if (!billingSameAsShipping && !val.trim()) return 'Billing name is required';
        return '';
      case 'billingStreetAddress':
        if (!billingSameAsShipping && !val.trim()) return 'Billing address is required';
        return '';
      case 'billingCity':
        if (!billingSameAsShipping && !val.trim()) return 'Billing city is required';
        return '';
      case 'billingPostalCode':
        if (!billingSameAsShipping && !val.trim()) return 'Billing ZIP is required';
        if (!billingSameAsShipping && !isValidPostalCode(val, billingAddress.country))
          return 'Enter a valid postal code';
        return '';
      default:
        return '';
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    let val = '';
    if (field === 'email') val = email;
    else if (field in shippingAddress) val = shippingAddress[field as keyof Address] || '';
    else if (field === 'cardNumber') val = paymentData.cardNumber;
    else if (field === 'expiryDate') val = paymentData.expiryDate;
    else if (field === 'securityCode') val = paymentData.securityCode;
    else if (field.startsWith('billing')) {
      const sub = field.replace('billing', '');
      const key = (sub.charAt(0).toLowerCase() + sub.slice(1)) as keyof Address;
      val = billingAddress[key] || '';
    }

    const err = validateField(field, val);
    setErrors((prev) => {
      const copy = { ...prev };
      if (err) copy[field] = err;
      else delete copy[field];
      return copy;
    });
  };

  // Full form submission handler
  const handlePlaceOrder = () => {
    const newErrors: Record<string, string> = {};

    const checks: [string, string][] = [
      ['email', email],
      ['fullName', shippingAddress.fullName],
      ['streetAddress', shippingAddress.streetAddress],
      ['city', shippingAddress.city],
      ['postalCode', shippingAddress.postalCode],
      ['cardNumber', paymentData.cardNumber],
      ['expiryDate', paymentData.expiryDate],
      ['securityCode', paymentData.securityCode],
    ];

    if (!billingSameAsShipping) {
      checks.push(['billingFullName', billingAddress.fullName]);
      checks.push(['billingStreetAddress', billingAddress.streetAddress]);
      checks.push(['billingCity', billingAddress.city]);
      checks.push(['billingPostalCode', billingAddress.postalCode]);
    }

    checks.forEach(([field, val]) => {
      const err = validateField(field, val);
      if (err) newErrors[field] = err;
    });

    setErrors(newErrors);
    setTouched(
      checks.reduce((acc, [f]) => {
        acc[f] = true;
        return acc;
      }, {} as Record<string, boolean>)
    );

    const firstInvalidField = Object.keys(newErrors)[0];
    if (firstInvalidField) {
      const el = inputRefs.current[firstInvalidField];
      if (el) {
        el.focus();
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Process order mock
    setIsSubmitting(true);
    setTimeout(() => {
      const orderRecord: Order = {
        orderNumber: `SN-${Math.floor(100000 + Math.random() * 900000)}`,
        items: [...items],
        customerEmail: email,
        shippingAddress: { ...shippingAddress },
        billingAddress: billingSameAsShipping ? { ...shippingAddress } : { ...billingAddress },
        shippingMethod: currentShippingMethod,
        subtotalCents,
        shippingCents,
        discountCents,
        totalCents,
        placedAt: new Date().toISOString(),
      };

      setCompletedOrder(orderRecord);
      setIsSubmitting(false);
      onClearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 900);
  };

  // Express Browser Pay click mock
  const handleExpressPay = () => {
    // Quick autofill demo credentials
    setEmail('customer@example.com');
    setShippingAddress({
      fullName: 'Alex Morgan',
      streetAddress: '123 Main Street',
      city: 'New York',
      state: 'NY',
      postalCode: '10001',
      country: 'United States',
    });
    setPaymentData({
      cardNumber: '4242 4242 4242 4242',
      expiryDate: '12 / 28',
      securityCode: '123',
      cardBrand: 'visa',
    });
  };

  // If order is completed, show OrderConfirmation
  if (completedOrder) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <CheckoutHeader onReturnToShop={onReturnToShop} />
        <main className="flex-1">
          <OrderConfirmation
            order={completedOrder}
            onContinueShopping={onReturnToShop}
          />
        </main>
        <CheckoutFooter />
      </div>
    );
  }

  // If cart is empty, show clean empty state
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-white">
        <CheckoutHeader onReturnToShop={onReturnToShop} />
        <main className="flex-1 flex items-center justify-center py-24 px-[2.8vw]">
          <div className="max-w-[420px] text-center space-y-6">
            <h1 className="text-sm font-sans uppercase tracking-[0.2em] font-normal text-black">
              YOUR CART IS EMPTY
            </h1>
            <p className="text-xs font-sans font-light text-neutral-500 leading-relaxed">
              Your bag currently has no items. Explore our latest Men's Winter Collection
              to add pieces to your bag.
            </p>
            <div>
              <button
                type="button"
                onClick={onReturnToShop}
                className="inline-block px-8 h-11 bg-black text-white hover:bg-neutral-800 transition-colors text-xs font-medium tracking-[0.15em] uppercase cursor-pointer"
              >
                Return to Shop
              </button>
            </div>
          </div>
        </main>
        <CheckoutFooter />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-black font-sans selection:bg-black selection:text-white">
      {/* 1. Simplified Focused Header */}
      <CheckoutHeader onReturnToShop={onReturnToShop} />

      {/* 2. Mobile Collapsible Summary Bar (< 1024px) */}
      <div className="lg:hidden border-b border-black/10 bg-neutral-50">
        <button
          type="button"
          onClick={() => setMobileSummaryOpen(!mobileSummaryOpen)}
          className="w-full px-[2.8vw] py-3.5 flex items-center justify-between text-xs font-sans tracking-wide"
        >
          <div className="flex items-center gap-2 text-neutral-800">
            <span>{mobileSummaryOpen ? 'Hide order summary' : 'Show order summary'}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform ${mobileSummaryOpen ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <polyline points="6 9 12 15 18 9" strokeWidth="1.5" />
            </svg>
          </div>
          <span className="font-medium text-black">{formatCents(totalCents)}</span>
        </button>

        {mobileSummaryOpen && (
          <div className="px-[2.8vw] py-5 border-t border-black/10 bg-white">
            <OrderSummary
              items={items}
              subtotalCents={subtotalCents}
              shippingCents={shippingCents}
              discountCents={discountCents}
              appliedDiscountCode={appliedDiscountCode}
              onApplyDiscount={handleApplyDiscount}
              onRemoveDiscount={handleRemoveDiscount}
              hideSubmitButton={true}
            />
          </div>
        )}
      </div>

      {/* 3. Main Checkout Grid */}
      <main className="flex-1 max-w-[1280px] w-full mx-auto px-[2.8vw] py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column (60%): Customer & Payment Forms */}
          <div className="lg:col-span-7 space-y-10">
            {/* 1. Express Pay Button */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleExpressPay}
                className="w-full h-11 bg-black text-white hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 text-xs font-medium tracking-[0.15em] uppercase cursor-pointer"
              >
                <span>Express Checkout · Pay with browser</span>
              </button>
              <div className="flex items-center justify-between gap-4 py-1">
                <div className="h-[0.5px] bg-black/15 flex-1" />
                <span className="text-[10px] font-sans font-light uppercase tracking-widest text-neutral-400">
                  Or continue below
                </span>
                <div className="h-[0.5px] bg-black/15 flex-1" />
              </div>
            </div>

            {/* 2. Customer Info: Email */}
            <section className="space-y-4">
              <h2 className="text-xs font-sans font-medium uppercase tracking-[0.15em] text-black">
                1. Customer information
              </h2>
              <div>
                <label
                  htmlFor="email"
                  className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                >
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  ref={setRef('email')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => handleBlur('email')}
                  placeholder="your.email@domain.com"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                  className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
                    errors.email
                      ? 'border-red-600 focus:border-red-600'
                      : 'border-[#000000]/30 focus:border-[#000000]'
                  }`}
                />
                {errors.email && (
                  <p id="email-error" className="text-[11px] font-sans font-light text-red-600 mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
            </section>

            {/* 3. Shipping Address */}
            <section className="space-y-4">
              <h2 className="text-xs font-sans font-medium uppercase tracking-[0.15em] text-black">
                2. Shipping address
              </h2>

              <div className="space-y-4">
                {/* Full name */}
                <div>
                  <label
                    htmlFor="shipping-name"
                    className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="shipping-name"
                    name="shipping-name"
                    type="text"
                    autoComplete="name"
                    ref={setRef('fullName')}
                    value={shippingAddress.fullName}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, fullName: e.target.value })
                    }
                    onBlur={() => handleBlur('fullName')}
                    placeholder="First and last name"
                    aria-invalid={!!errors.fullName}
                    className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
                      errors.fullName
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#000000]/30 focus:border-[#000000]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-[11px] font-sans font-light text-red-600 mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Street address */}
                <div>
                  <label
                    htmlFor="shipping-address"
                    className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                  >
                    Street address
                  </label>
                  <input
                    id="shipping-address"
                    name="shipping-address"
                    type="text"
                    autoComplete="address-line1"
                    ref={setRef('streetAddress')}
                    value={shippingAddress.streetAddress}
                    onChange={(e) =>
                      setShippingAddress({ ...shippingAddress, streetAddress: e.target.value })
                    }
                    onBlur={() => handleBlur('streetAddress')}
                    placeholder="Street address, apartment, suite"
                    aria-invalid={!!errors.streetAddress}
                    className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
                      errors.streetAddress
                        ? 'border-red-600 focus:border-red-600'
                        : 'border-[#000000]/30 focus:border-[#000000]'
                    }`}
                  />
                  {errors.streetAddress && (
                    <p className="text-[11px] font-sans font-light text-red-600 mt-1">
                      {errors.streetAddress}
                    </p>
                  )}
                </div>

                {/* City & State */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="shipping-city"
                      className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                    >
                      City
                    </label>
                    <input
                      id="shipping-city"
                      name="shipping-city"
                      type="text"
                      autoComplete="address-level2"
                      ref={setRef('city')}
                      value={shippingAddress.city}
                      onChange={(e) =>
                        setShippingAddress({ ...shippingAddress, city: e.target.value })
                      }
                      onBlur={() => handleBlur('city')}
                      placeholder="City"
                      aria-invalid={!!errors.city}
                      className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
                        errors.city
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#000000]/30 focus:border-[#000000]'
                      }`}
                    />
                    {errors.city && (
                      <p className="text-[11px] font-sans font-light text-red-600 mt-1">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="shipping-state"
                      className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                    >
                      State / Province <span className="text-neutral-400 lowercase">(opt)</span>
                    </label>
                    <input
                      id="shipping-state"
                      name="shipping-state"
                      type="text"
                      autoComplete="address-level1"
                      value={shippingAddress.state}
                      onChange={(e) =>
                        setShippingAddress({ ...shippingAddress, state: e.target.value })
                      }
                      placeholder="State / Region"
                      className="w-full h-11 px-3 bg-transparent border border-[#000000]/30 focus:border-[#000000] text-xs font-sans font-light outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Postal Code & Country */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="shipping-postal"
                      className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                    >
                      ZIP / Postal code
                    </label>
                    <input
                      id="shipping-postal"
                      name="shipping-postal"
                      type="text"
                      autoComplete="postal-code"
                      inputMode="text"
                      ref={setRef('postalCode')}
                      value={shippingAddress.postalCode}
                      onChange={(e) =>
                        setShippingAddress({ ...shippingAddress, postalCode: e.target.value })
                      }
                      onBlur={() => handleBlur('postalCode')}
                      placeholder="10001"
                      aria-invalid={!!errors.postalCode}
                      className={`w-full h-11 px-3 bg-transparent border text-xs font-sans font-light outline-none transition-colors ${
                        errors.postalCode
                          ? 'border-red-600 focus:border-red-600'
                          : 'border-[#000000]/30 focus:border-[#000000]'
                      }`}
                    />
                    {errors.postalCode && (
                      <p className="text-[11px] font-sans font-light text-red-600 mt-1">
                        {errors.postalCode}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="shipping-country"
                      className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                    >
                      Country
                    </label>
                    <select
                      id="shipping-country"
                      name="shipping-country"
                      autoComplete="country-name"
                      value={shippingAddress.country}
                      onChange={(e) =>
                        setShippingAddress({ ...shippingAddress, country: e.target.value })
                      }
                      className="w-full h-11 px-3 bg-white border border-[#000000]/30 focus:border-[#000000] text-xs font-sans font-light outline-none transition-colors cursor-pointer"
                    >
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="France">France</option>
                      <option value="Germany">Germany</option>
                      <option value="Australia">Australia</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* 4. Shipping Method */}
            <section className="space-y-4">
              <h2 className="text-xs font-sans font-medium uppercase tracking-[0.15em] text-black">
                3. Shipping method
              </h2>

              {!isAddressReadyForShipping ? (
                <div className="p-4 bg-neutral-50 border border-black/10 text-xs font-sans font-light text-neutral-500">
                  No shipping methods are available for the address given.
                </div>
              ) : (
                <div className="space-y-2 border border-black/15 divide-y divide-black/10">
                  {shippingMethods.map((method) => {
                    const isSelected = selectedShippingMethodId === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`p-4 flex items-center justify-between cursor-pointer transition-colors ${
                          isSelected ? 'bg-neutral-50/80' : 'hover:bg-neutral-50/40'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="shipping-method"
                            checked={isSelected}
                            onChange={() => setSelectedShippingMethodId(method.id)}
                            className="accent-black w-4 h-4 cursor-pointer"
                          />
                          <div>
                            <p className="text-xs font-sans font-medium uppercase text-black">
                              {method.name}
                            </p>
                            <p className="text-[11px] font-sans font-light text-neutral-500">
                              {method.description}
                            </p>
                          </div>
                        </div>
                        <span className="text-xs font-sans font-normal text-black">
                          {method.priceCents === 0 ? 'Free' : formatCents(method.priceCents)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}
            </section>

            {/* 5. Payment Details */}
            <section className="space-y-4">
              <h2 className="text-xs font-sans font-medium uppercase tracking-[0.15em] text-black">
                4. Payment details
              </h2>

              <div className="border border-black/15 p-5 bg-neutral-50/40">
                <PaymentForm
                  value={paymentData}
                  onChange={setPaymentData}
                  errors={{
                    cardNumber: errors.cardNumber,
                    expiryDate: errors.expiryDate,
                    securityCode: errors.securityCode,
                  }}
                  onBlurField={(f) => handleBlur(f)}
                  disabled={isSubmitting}
                />
              </div>
            </section>

            {/* 6. Billing Address Checkbox & Expandable Fields */}
            <section className="space-y-4 pt-2">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={billingSameAsShipping}
                  onChange={(e) => setBillingSameAsShipping(e.target.checked)}
                  className="w-4 h-4 accent-black cursor-pointer"
                />
                <span className="text-xs font-sans font-light tracking-wide text-neutral-800">
                  Billing address same as shipping
                </span>
              </label>

              {!billingSameAsShipping && (
                <div className="space-y-4 p-5 bg-neutral-50 border border-black/10 mt-3">
                  <h3 className="text-xs font-sans font-medium uppercase tracking-[0.15em] text-black">
                    Billing address
                  </h3>

                  <div>
                    <label
                      htmlFor="billing-name"
                      className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                    >
                      Billing full name
                    </label>
                    <input
                      id="billing-name"
                      type="text"
                      ref={setRef('billingFullName')}
                      value={billingAddress.fullName}
                      onChange={(e) =>
                        setBillingAddress({ ...billingAddress, fullName: e.target.value })
                      }
                      onBlur={() => handleBlur('billingFullName')}
                      placeholder="Name on bill"
                      className="w-full h-11 px-3 bg-white border border-[#000000]/30 focus:border-[#000000] text-xs font-sans font-light outline-none"
                    />
                    {errors.billingFullName && (
                      <p className="text-[11px] font-sans font-light text-red-600 mt-1">
                        {errors.billingFullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="billing-address"
                      className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                    >
                      Billing street address
                    </label>
                    <input
                      id="billing-address"
                      type="text"
                      ref={setRef('billingStreetAddress')}
                      value={billingAddress.streetAddress}
                      onChange={(e) =>
                        setBillingAddress({ ...billingAddress, streetAddress: e.target.value })
                      }
                      onBlur={() => handleBlur('billingStreetAddress')}
                      placeholder="Billing street address"
                      className="w-full h-11 px-3 bg-white border border-[#000000]/30 focus:border-[#000000] text-xs font-sans font-light outline-none"
                    />
                    {errors.billingStreetAddress && (
                      <p className="text-[11px] font-sans font-light text-red-600 mt-1">
                        {errors.billingStreetAddress}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="billing-city"
                        className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                      >
                        City
                      </label>
                      <input
                        id="billing-city"
                        type="text"
                        ref={setRef('billingCity')}
                        value={billingAddress.city}
                        onChange={(e) =>
                          setBillingAddress({ ...billingAddress, city: e.target.value })
                        }
                        onBlur={() => handleBlur('billingCity')}
                        placeholder="City"
                        className="w-full h-11 px-3 bg-white border border-[#000000]/30 focus:border-[#000000] text-xs font-sans font-light outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="billing-postal"
                        className="text-[11px] font-sans font-light uppercase tracking-[0.15em] text-[#000000] block mb-1.5"
                      >
                        ZIP / Postal code
                      </label>
                      <input
                        id="billing-postal"
                        type="text"
                        ref={setRef('billingPostalCode')}
                        value={billingAddress.postalCode}
                        onChange={(e) =>
                          setBillingAddress({ ...billingAddress, postalCode: e.target.value })
                        }
                        onBlur={() => handleBlur('billingPostalCode')}
                        placeholder="Postal code"
                        className="w-full h-11 px-3 bg-white border border-[#000000]/30 focus:border-[#000000] text-xs font-sans font-light outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right Column (40%): Sticky Order Summary on Desktop */}
          <div className="hidden lg:block lg:col-span-5 sticky top-8">
            <div className="p-6 bg-white border border-black/10">
              <h2 className="text-xs font-sans font-medium uppercase tracking-[0.15em] text-black mb-5 border-b border-black/10 pb-3">
                Order Summary
              </h2>
              <OrderSummary
                items={items}
                subtotalCents={subtotalCents}
                shippingCents={shippingCents}
                discountCents={discountCents}
                appliedDiscountCode={appliedDiscountCode}
                onApplyDiscount={handleApplyDiscount}
                onRemoveDiscount={handleRemoveDiscount}
                isSubmitting={isSubmitting}
                onPlaceOrder={handlePlaceOrder}
              />
            </div>
          </div>
        </div>
      </main>

      {/* 4. Mobile Sticky Bottom Bar (< 1024px) */}
      <div className="lg:hidden sticky bottom-0 inset-x-0 bg-white border-t border-black/15 p-4 shadow-lg z-30">
        <button
          type="button"
          onClick={handlePlaceOrder}
          disabled={isSubmitting}
          className="w-full h-12 bg-black text-white hover:bg-neutral-800 transition-colors text-xs font-medium tracking-[0.15em] uppercase cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <span>Processing order...</span>
          ) : (
            <span>Place Order · {formatCents(totalCents)}</span>
          )}
        </button>
      </div>

      {/* 5. Simplified Footer */}
      <CheckoutFooter />
    </div>
  );
};
