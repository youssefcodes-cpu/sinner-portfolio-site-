export interface Product {
  id: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  category: string;
  onSale: boolean;
  altText: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  size?: string;
}

export interface Address {
  fullName: string;
  streetAddress: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface ShippingMethod {
  id: string;
  name: string;
  description: string;
  priceCents: number;
}

export interface PaymentDetails {
  cardNumber: string;
  expiryDate: string;
  securityCode: string;
  nameOnCard?: string;
}

export interface Order {
  orderNumber: string;
  items: CartItem[];
  customerEmail: string;
  shippingAddress: Address;
  billingAddress: Address;
  shippingMethod: ShippingMethod;
  subtotalCents: number;
  shippingCents: number;
  discountCents: number;
  totalCents: number;
  placedAt: string;
}
