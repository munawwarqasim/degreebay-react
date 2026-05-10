import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { ASSOCIATION_FEE_PRODUCT } from '@/config/associationFee';

const CartContext = createContext();

const CART_STORAGE_KEY = 'e-commerce-cart';

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Initialize cart from localStorage securely
  const [cartItems, setCartItems] = useState(() => {
    try {
      const storedCart = localStorage.getItem(CART_STORAGE_KEY);
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from local storage", error);
      return [];
    }
  });

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to local storage", error);
    }
  }, [cartItems]);

  const addToCart = useCallback((product, variant, quantity, availableQuantity) => {
    return new Promise((resolve, reject) => {
      // Validate inputs
      if (!product || !variant) {
        reject(new Error("Invalid product or variant data"));
        return;
      }

      // Inventory check
      if (variant.manage_inventory) {
        const existingItem = cartItems.find(item => item.variant.id === variant.id);
        const currentCartQuantity = existingItem ? existingItem.quantity : 0;
        if ((currentCartQuantity + quantity) > availableQuantity) {
          reject(new Error(`Not enough stock. Only ${availableQuantity} available.`));
          return;
        }
      }

      setCartItems(prevItems => {
        // Special Logic: Association Fee
        // If adding Association Fee, remove any existing Association Fee of DIFFERENT currency 
        // to prevent mixing currencies in the cart.
        const isAssociationFee = product.id === ASSOCIATION_FEE_PRODUCT.id;
        let newItems = [...prevItems];

        if (isAssociationFee) {
             // Filter out any OLD association fees (e.g. user switched INR to USD)
             newItems = newItems.filter(item => item.product.id !== ASSOCIATION_FEE_PRODUCT.id);
        }

        const existingItemIndex = newItems.findIndex(item => item.variant.id === variant.id);
        
        if (existingItemIndex > -1) {
          // Update quantity if exists
          const existingItem = newItems[existingItemIndex];
          newItems[existingItemIndex] = {
            ...existingItem,
            quantity: existingItem.quantity + quantity
          };
        } else {
          // Add new item
          newItems.push({ product, variant, quantity });
        }
        
        return newItems;
      });
      resolve();
    });
  }, [cartItems]);

  const removeFromCart = useCallback((variantId) => {
    setCartItems(prevItems => prevItems.filter(item => item.variant.id !== variantId));
  }, []);

  const updateQuantity = useCallback((variantId, quantity) => {
    if (quantity < 1) return;
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.variant.id === variantId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // Calculate total price accurately based on variants
  const getCartTotal = useCallback(() => {
    return cartItems.reduce((total, item) => {
      const price = item.variant.sale_price_in_cents ?? item.variant.price_in_cents;
      return total + (price * item.quantity);
    }, 0);
  }, [cartItems]);

  const value = useMemo(() => ({
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
  }), [cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal]);

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  )
};