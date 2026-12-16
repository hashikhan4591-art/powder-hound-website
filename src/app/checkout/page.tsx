"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Lock, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "", card: "" });
  const [done, setDone] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6.95;
  const total = subtotal + shipping;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    if (!form.name || !form.email || !form.address || !form.card) { setErr("Please fill in all required fields."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setErr("Enter a valid email."); return; }
    setLoading(true);
    const r = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: form.name, email: form.email, address: `${form.address}, ${form.city} ${form.zip}`, items }) });
    setLoading(false);
    if (r.ok) { const d = await r.json(); setDone(d.orderId); clear(); }
    else setErr("Something went wrong. Please try again.");
  };

  if (done) return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <CheckCircle2 size={72} className="mx-auto text-[#FF5263] mb-6" />
      <h1 className="font-display font-black text-5xl text-[#35152F]">ORDER <span className="text-[#FF5263]">CONFIRMED</span></h1>
      <p className="mt-4 text-[#35152F]/70 text-lg">Order #{done} is in the queue. Your gear will be printed to order and shipped in 3–5 business days.</p>
      <p className="mt-2 text-sm text-[#35152F]/50">A confirmation email is on its way to {form.email}.</p>
      <Link href="/shop" className="inline-flex items-center gap-2 mt-8 bg-[#35152F] text-[#F6F0E7] font-display font-black uppercase tracking-widest px-8 py-4 rounded-full">Keep shopping <ArrowRight size={16} /></Link>
    </div>
  );

  if (items.length === 0) return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1 className="font-display font-black text-4xl text-[#35152F]">Your cart is empty.</h1>
      <Link href="/shop" className="inline-block mt-6 bg-[#FF5263] text-white font-display font-black uppercase tracking-widest px-8 py-4 rounded-full">Shop now</Link>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="font-display font-black text-5xl text-[#35152F] mb-8">CHECK<span className="text-[#FF5263]">OUT</span></h1>
      <div className="grid lg:grid-cols-2 gap-10">
        <form onSubmit={submit} className="bg-white border-2 border-[#35152F] rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-black text-xl uppercase tracking-widest">Shipping</h2>
          <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Full name *" className="w-full border-2 border-[#35152F]/20 rounded-full px-5 py-3 focus:outline-none focus:border-[#FF5263]" />
          <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email *" type="email" className="w-full border-2 border-[#35152F]/20 rounded-full px-5 py-3 focus:outline-none focus:border-[#FF5263]" />
          <input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Street address *" className="w-full border-2 border-[#35152F]/20 rounded-full px-5 py-3 focus:outline-none focus:border-[#FF5263]" />
          <div className="grid grid-cols-2 gap-3">
            <input value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} placeholder="City" className="border-2 border-[#35152F]/20 rounded-full px-5 py-3 focus:outline-none focus:border-[#FF5263]" />
            <input value={form.zip} onChange={e => setForm({ ...form, zip: e.target.value })} placeholder="ZIP" className="border-2 border-[#35152F]/20 rounded-full px-5 py-3 focus:outline-none focus:border-[#FF5263]" />
          </div>
          <h2 className="font-display font-black text-xl uppercase tracking-widest pt-4 flex items-center gap-2"><Lock size={18} /> Payment</h2>
          <input value={form.card} onChange={e => setForm({ ...form, card: e.target.value })} placeholder="Card number (demo — any digits) *" className="w-full border-2 border-[#35152F]/20 rounded-full px-5 py-3 focus:outline-none focus:border-[#FF5263]" />
          <p className="text-xs text-[#35152F]/50">Demo checkout — no real payment is processed. Orders are stored in the database for fulfillment.</p>
          {err && <p className="text-[#FF5263] font-bold text-sm">{err}</p>}
          <button disabled={loading} className="w-full bg-[#FF5263] text-white font-display font-black uppercase tracking-widest py-4 rounded-full hover:bg-[#35152F] transition-colors disabled:opacity-50">{loading ? "Processing..." : `Place order — $${total.toFixed(2)}`}</button>
        </form>
        <aside className="bg-[#35152F] text-[#F6F0E7] rounded-3xl p-6 h-fit">
          <h2 className="font-display font-black text-xl uppercase tracking-widest mb-4">Your order</h2>
          <div className="space-y-3">
            {items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <img src={item.image} alt="" className="w-12 h-14 object-cover rounded-lg" />
                <div className="flex-1 min-w-0"><p className="font-bold text-sm truncate">{item.name}</p><p className="text-xs text-white/50">{item.color} · {item.size} · Qty {item.qty}</p></div>
                <span className="font-bold">${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-white/15 mt-5 pt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-white/60">Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-white/60">Shipping</span><span>{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span></div>
            <div className="flex justify-between font-display font-black text-xl pt-2"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
