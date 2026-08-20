import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [loading, setLoading] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      const savedCart = localStorage.getItem('guestCart');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    }
  }, [isAuthenticated]);

  const fetchCart = async () => {
    try {
      setLoading(true);
      const response = await api.get('/cart');
      setCart(response.data);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId, quantity = 1) => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await api.post('/cart/add', { productId, quantity });
        await fetchCart();
      } else {
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items":[],"total":0}');
        const existingItem = guestCart.items.find(item => item.productId === productId);
        if (existingItem) {
          existingItem.quantity += quantity;
        } else {
          guestCart.items.push({ productId, quantity, price: 0 });
        }
        guestCart.total = guestCart.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        setCart(guestCart);
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to add to cart' };
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await api.put('/cart/update', { productId, quantity });
        await fetchCart();
      } else {
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items":[],"total":0}');
        const item = guestCart.items.find(item => item.productId === productId);
        if (item) {
          if (quantity <= 0) {
            guestCart.items = guestCart.items.filter(item => item.productId !== productId);
          } else {
            item.quantity = quantity;
          }
        }
        guestCart.total = guestCart.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        setCart(guestCart);
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to update cart' };
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await api.delete(`/cart/remove/${productId}`);
        await fetchCart();
      } else {
        const guestCart = JSON.parse(localStorage.getItem('guestCart') || '{"items":[],"total":0}');
        guestCart.items = guestCart.items.filter(item => item.productId !== productId);
        guestCart.total = guestCart.items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        setCart(guestCart);
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to remove from cart' };
    } finally {
      setLoading(false);
    }
  };

  const clearCart = async () => {
    try {
      setLoading(true);
      if (isAuthenticated) {
        await api.delete('/cart/clear');
        setCart({ items: [], total: 0 });
      } else {
        localStorage.removeItem('guestCart');
        setCart({ items: [], total: 0 });
      }
      return { success: true };
    } catch (error) {
      return { success: false, error: error.response?.data?.error || 'Failed to clear cart' };
    } finally {
      setLoading(false);
    }
  };

  const value = {
    cart,
    loading,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    fetchCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
