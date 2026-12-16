"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartItem = { slug: string; name: string; price: number; image: string; size: string; color: string; qty: number; };
type CartCtx = {
  items: CartItem[]; add: (i: CartItem) => void; remove: (idx: number) => void; updateQty: (idx: number, qty: number) => void;
  clear: () => void; count: number; subtotal: number; open: boolean; setOpen: (v: boolean) => void;
};
const Ctx = createContext<CartCtx | null>(null);
export function useCart() { const c = useContext(Ctx); if (!c) throw new Error("cart"); return c; }

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  useEffect(() => { try { const raw = localStorage.getItem("ph-cart"); if (raw) setItems(JSON.parse(raw)); } catch {} }, []);
  useEffect(() => { try { localStorage.setItem("ph-cart", JSON.stringify(items)); } catch {} }, [items]);
  const add = (item: CartItem) => {
    setItems(prev => {
      const idx = prev.findIndex(p => p.slug === item.slug && p.size === item.size && p.color === item.color);
      if (idx >= 0) { const next = [...prev]; next[idx] = { ...next[idx], qty: next[idx].qty + item.qty }; return next; }
      return [...prev, item];
    });
    setOpen(true);
  };
  const remove = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx));
  const updateQty = (idx: number, qty: number) => setItems(prev => prev.map((p, i) => i === idx ? { ...p, qty: Math.max(1, qty) } : p));
  const clear = () => setItems([]);
  const count = items.reduce((a, b) => a + b.qty, 0);
  const subtotal = items.reduce((a, b) => a + b.price * b.qty, 0);
  return <Ctx.Provider value={{ items, add, remove, updateQty, clear, count, subtotal, open, setOpen }}>{children}</Ctx.Provider>;
}
