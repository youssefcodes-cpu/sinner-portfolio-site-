/**
 * Form field validation utilities for Checkout.
 * Strict checks: email, required text, postal codes, credit card Luhn check, expiry, CVC.
 */

export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

export function isValidPostalCode(postalCode: string, country = 'United States'): boolean {
  const clean = postalCode.trim();
  if (!clean) return false;
  if (country === 'United States') {
    return /^\d{5}(-\d{4})?$/.test(clean);
  }
  // Generic alphanumeric postal code for other regions (3 to 10 chars)
  return /^[A-Za-z0-9\s-]{3,10}$/.test(clean);
}

/**
 * Standard Luhn Algorithm for payment card number validation.
 */
export function isValidCardNumber(cardNumber: string): boolean {
  const sanitized = cardNumber.replace(/\D/g, '');
  if (sanitized.length < 13 || sanitized.length > 19) {
    return false;
  }

  let sum = 0;
  let shouldDouble = false;
  for (let i = sanitized.length - 1; i >= 0; i--) {
    let digit = parseInt(sanitized.charAt(i), 10);

    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }

    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

export function getCardBrand(cardNumber: string): 'visa' | 'mastercard' | 'amex' | 'unknown' {
  const clean = cardNumber.replace(/\D/g, '');
  if (/^4/.test(clean)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(clean)) return 'mastercard';
  if (/^3[47]/.test(clean)) return 'amex';
  return 'unknown';
}

export function isValidExpiry(expiry: string): boolean {
  const clean = expiry.replace(/\s/g, '');
  const match = clean.match(/^(\d{2})\/(\d{2}|\d{4})$/);
  if (!match) return false;

  const month = parseInt(match[1], 10);
  let year = parseInt(match[2], 10);

  if (month < 1 || month > 12) return false;

  if (year < 100) {
    year += 2000;
  }

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  if (year < currentYear) return false;
  if (year === currentYear && month < currentMonth) return false;

  return true;
}

export function isValidCVC(cvc: string, cardBrand: 'visa' | 'mastercard' | 'amex' | 'unknown' = 'unknown'): boolean {
  const clean = cvc.trim();
  if (cardBrand === 'amex') {
    return /^\d{4}$/.test(clean);
  }
  return /^\d{3,4}$/.test(clean);
}
