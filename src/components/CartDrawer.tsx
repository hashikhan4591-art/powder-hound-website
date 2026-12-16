"use client";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CartDrawer() {
  const { items, open, setOpen, remove, updateQty, subtotal, count } = useCart();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[80]">
      <div className="absolute inset-0 bg-[#35152F]/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-[#F6F0E7] border-l-4 border-[#35152F] flex flex-col animate-[slideIn_.3s_ease]">
        <div className="flex items-center justify-between p-5 border-b-2 border-[#35152F]">
          <h2 className="font-display font-black text-2xl uppercase flex items-center gap-2"><ShoppingBag size={22} /> Cart ({count})</h2>
          <button onClick={() => setOpen(false)} className="w-10 h-10 grid place-items-center rounded-full border-2 border-[#35152F] hover:bg-[#FF5263] hover:text-white transition-colors" aria-label="Close cart"><X size={18} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-display font-black text-2xl mb-2">Your cart is empty.</p>
              <p className="text-[#35152F]/60 mb-6">The powder isn&apos;t going to chase itself.</p>
              <Link href="/shop" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 bg-[#35152F] text-[#F6F0E7] px-6 py-3 rounded-full font-bold uppercase tracking-widest text-sm">Shop now <ArrowRight size={16} /></Link>
            </div>
          ) : items.map((item, i) => (
            <div key={i} className="flex gap-3 bg-white border-2 border-[#35152F] rounded-2xl p-3">
              <img src={item.image} alt={item.name} className="w-20 h-24 object-cover rounded-xl border border-[#35152F]/10" />
              <div className="flex-1 min-w-0">
                <p className="font-display font-black leading-tight">{item.name}</p>
                <p className="text-xs text-[#35152F]/60 mt-1">{item.color} · Size {item.size}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQty(i, item.qty - 1)} className="w-7 h-7 rounded-full border-2 border-[#35152F] grid place-items-center" aria-label="Decrease"><Minus size={12} /></button>
                    <span className="font-bold w-5 text-center">{item.qty}</span>
                    <button onClick={() => updateQty(i, item.qty + 1)} className="w-7 h-7 rounded-full border-2 border-[#35152F] grid place-items-center" aria-label="Increase"><Plus size={12} /></button>
                  </div>
                  <span className="font-display font-black">${(item.price * item.qty).toFixed(0)}</span>
                </div>
              </div>
              <button onClick={() => remove(i)} className="self-start text-[#35152F]/40 hover:text-[#FF5263]" aria-label="Remove"><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="p-5 border-t-2 border-[#35152F] bg-white">
            <div className="flex justify-between font-display font-black text-xl mb-1"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <p className="text-xs text-[#35152F]/50 mb-4">Shipping & taxes calculated at checkout. Free over $75.</p>
            <Link href="/checkout" onClick={() => setOpen(false)} className="block text-center bg-[#FF5263] text-white font-display font-black uppercase tracking-widest py-4 rounded-full hover:bg-[#35152F] transition-colors">Checkout <ArrowRight size={16} className="inline ml-1" /></Link>
            <Link href="/cart" onClick={() => setOpen(false)} className="block text-center mt-2 text-sm font-bold underline underline-offset-4">View full cart</Link>
          </div>
        )}
      </aside>
      <style>{`@keyframes slideIn { from { transform: translateX(100%);} to { transform: translateX(0);} }`}</style>
    </div>
  );
}
