"use client";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CartPage() {
  const { items, remove, updateQty, subtotal, clear } = useCart();
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6.95;
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <Link href="/shop" className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-widest text-[#35152F]/60 hover:text-[#FF5263] mb-6"><ArrowLeft size={16} /> Continue shopping</Link>
      <h1 className="font-display font-black text-5xl text-[#35152F] mb-8">YOUR <span className="text-[#FF5263]">CART</span></h1>
      {items.length === 0 ? (
        <div className="text-center py-20 bg-white border-2 border-dashed border-[#35152F]/30 rounded-3xl">
          <p className="font-display font-black text-3xl mb-3">Nothing in the cart yet.</p>
          <p className="text-[#35152F]/60 mb-8">First tracks are the best ones. Go find yours.</p>
          <Link href="/shop" className="inline-flex items-center gap-2 bg-[#FF5263] text-white font-display font-black uppercase tracking-widest px-8 py-4 rounded-full">Shop the collection <ArrowRight size={16} /></Link>
        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <div key={i} className="flex gap-4 bg-white border-2 border-[#35152F] rounded-3xl p-4">
                <img src={item.image} alt={item.name} className="w-24 h-28 object-cover rounded-2xl" />
                <div className="flex-1">
                  <p className="font-display font-black text-lg leading-tight">{item.name}</p>
                  <p className="text-sm text-[#35152F]/50">{item.color} · Size {item.size}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQty(i, item.qty - 1)} className="w-8 h-8 rounded-full border-2 border-[#35152F] grid place-items-center" aria-label="Decrease"><Minus size={14} /></button>
                      <span className="font-black w-6 text-center">{item.qty}</span>
                      <button onClick={() => updateQty(i, item.qty + 1)} className="w-8 h-8 rounded-full border-2 border-[#35152F] grid place-items-center" aria-label="Increase"><Plus size={14} /></button>
                    </div>
                    <span className="font-display font-black text-xl">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                </div>
                <button onClick={() => remove(i)} className="self-start text-[#35152F]/40 hover:text-[#FF5263]" aria-label="Remove"><Trash2 size={18} /></button>
              </div>
            ))}
            <button onClick={clear} className="text-sm font-bold underline underline-offset-4 text-[#35152F]/50 hover:text-[#FF5263]">Clear cart</button>
          </div>
          <aside className="bg-[#35152F] text-[#F6F0E7] rounded-3xl p-6 h-fit">
            <h2 className="font-display font-black text-2xl mb-4">ORDER SUMMARY</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-white/60">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
              <div className="flex justify-between"><span className="text-white/60">Shipping</span><span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
              <div className="border-t border-white/15 pt-3 flex justify-between font-display font-black text-xl"><span>Total</span><span>${(subtotal + shipping).toFixed(2)}</span></div>
            </div>
            {shipping > 0 && <p className="text-xs text-[#D8ED55] mt-3">Add ${(75 - subtotal).toFixed(2)} more for free shipping.</p>}
            <Link href="/checkout" className="block text-center mt-6 bg-[#FF5263] text-white font-display font-black uppercase tracking-widest py-4 rounded-full hover:bg-[#D8ED55] hover:text-[#35152F] transition-colors">Checkout <ArrowRight size={16} className="inline ml-1" /></Link>
          </aside>
        </div>
      )}
    </div>
  );
}
