import { useState, useCallback } from 'react';
import { CartItem, Product } from '../types';
import { PRODUCTS } from '../lib/constants';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    const defaultProduct = PRODUCTS[0];
    return defaultProduct
      ? [
          {
            product: defaultProduct,
            quantity: 1,
            size: 'XL',
          },
        ]
      : [];
  });

  const removeItem = useCallback((productId: string, size?: string) => {
    setItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && (size ? item.size === size : true))
      )
    );
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number, size?: string) => {
    if (quantity <= 0) {
      setItems((prev) =>
        prev.filter(
          (item) => !(item.product.id === productId && (size ? item.size === size : true))
        )
      );
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && (!size || item.size === size)
          ? { ...item, quantity }
          : item
      )
    );
  }, []);

  const addToCart = useCallback((product: Product, quantity = 1, size = 'XL') => {
    setItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.size === size
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity, size }];
    });
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return {
    items,
    removeItem,
    updateQuantity,
    addToCart,
    clearCart,
    totalCount,
    subtotal,
  };
}
