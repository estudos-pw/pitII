import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Cupcake } from '@/lib/pocketbase';

interface CartItemLocal {
  cupcake: Cupcake;
  quantity: number;
}

interface CartContextType {
  items: CartItemLocal[];
  addToCart: (cupcake: Cupcake, quantity?: number) => void;
  removeFromCart: (cupcakeId: string) => void;
  updateQuantity: (cupcakeId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItemLocal[]>(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const addToCart = (cupcake: Cupcake, quantity = 1) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.cupcake.id === cupcake.id);
      if (existing) {
        return prev.map((item) =>
          item.cupcake.id === cupcake.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { cupcake, quantity }];
    });
  };

  const removeFromCart = (cupcakeId: string) => {
    setItems((prev) => prev.filter((item) => item.cupcake.id !== cupcakeId));
  };

  const updateQuantity = (cupcakeId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cupcakeId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.cupcake.id === cupcakeId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.cupcake.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
