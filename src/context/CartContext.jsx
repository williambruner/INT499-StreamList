import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { catalog } from '../data/Data.js';

const STORAGE_KEY = 'eztechmovie-cart-v1';
const CartContext = createContext(null);
const validItem = (item) => item && typeof item.id === 'string' && Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99;

function readCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter(validItem).filter(item => catalog.some(p => p.id === item.id && (p.type !== 'subscription' || item.quantity === 1))) : [];
  } catch { return []; }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(readCart);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); }
    catch { setNotice('Browser storage is unavailable; your cart may not persist.'); }
  }, [cart]);

  function add(product) {
    setNotice('');
    // One of each subscription is allowed; merchandise quantities are unlimited.
    if (product.type === 'subscription' && cart.some(item => item.id === product.id)) {
      setNotice(`You can add only one ${product.name} subscription.`);
      return;
    }
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
                   : [...current, { id: product.id, quantity: 1 }];
    });
  }
  function setQuantity(id, quantity) {
    const p = catalog.find(product => product.id === id);
    if (!p) return;
    const clean = Math.floor(Number(quantity));
    if (!Number.isFinite(clean)) return;
    if (clean < 1) { remove(id); return; }
    if (p.type === 'subscription' && clean > 1) {
      setNotice(`Only one ${p.name} subscription is allowed.`);
      return;
    }
    setNotice('');
    setCart(current => current.map(item => item.id === id ? { ...item, quantity: Math.min(clean, 99) } : item));
  }
  function remove(id) { setNotice(''); setCart(current => current.filter(item => item.id !== id)); }
  function clear() { setNotice(''); setCart([]); }
  const lines = useMemo(() => cart.map(item => ({ ...catalog.find(p => p.id === item.id), quantity: item.quantity })), [cart]);
  const count = lines.reduce((sum, item) => sum + item.quantity, 0);
  const total = lines.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;
  return <CartContext.Provider value={{ lines, count, total, notice, add, setQuantity, remove, clear }} >{children}</CartContext.Provider>;
}
export function useCart() { const ctx = useContext(CartContext); if (!ctx) throw new Error('useCart requires CartProvider'); return ctx; }
