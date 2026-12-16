"use client";
import Link from "next/link";
import { useState } from "react";
import { Mountain, AtSign, Play, MessageCircle, ArrowRight, Check } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [err, setErr] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setErr("");
    const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
    if (r.ok) setDone(true); else setErr("Enter a valid email.");
  };
  return (
    <footer className="bg-[#35152F] text-[#F6F0E7] relative overflow-hidden">
      <div className="absolute -top-10 -right-10 font-display font-black text-[22vw] leading-none text-white/5 select-none pointer-events-none">PH</div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8 relative">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 bg-[#FF5263] grid place-items-center rounded-full"><Mountain size={22} /></span>
              <span className="font-display font-black text-2xl">POWDER<span className="text-[#FF5263]">HOUND</span></span>
            </div>
            <p className="text-white/60 leading-relaxed max-w-xs">Mountain state of mind. Everyday attitude. Gear for those who live beyond the slopes.</p>
            <div className="flex gap-3 mt-6">
              {[AtSign, Play, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" aria-label="Social link" className="w-10 h-10 rounded-full border border-white/20 grid place-items-center hover:bg-[#D8ED55] hover:text-[#35152F] hover:border-[#D8ED55] transition-all"><Icon size={18} /></a>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-display font-black uppercase tracking-widest text-sm text-[#D8ED55] mb-4">Shop</h4>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/shop" className="hover:text-[#FF5263]">Shop All</Link></li>
              <li><Link href="/shop?cat=tshirts" className="hover:text-[#FF5263]">T-Shirts</Link></li>
              <li><Link href="/shop?cat=longsleeve" className="hover:text-[#FF5263]">Long Sleeves</Link></li>
              <li><Link href="/shop?cat=hoodies" className="hover:text-[#FF5263]">Hoodies</Link></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <h4 className="font-display font-black uppercase tracking-widest text-sm text-[#D8ED55] mb-4">Brand</h4>
            <ul className="space-y-2 text-white/70">
              <li><Link href="/story" className="hover:text-[#FF5263]">Our Story</Link></li>
              <li><Link href="/cart" className="hover:text-[#FF5263]">Cart</Link></li>
              <li><Link href="/checkout" className="hover:text-[#FF5263]">Checkout</Link></li>
              <li><Link href="/admin" className="hover:text-[#FF5263]">Admin</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <h4 className="font-display font-black uppercase tracking-widest text-sm text-[#D8ED55] mb-4">Contact</h4>
            <p className="text-white/70 text-sm leading-relaxed">hello@powderhound.co<br />(713) 347-1775<br />Austin, TX — 9am–6pm PST</p>
            <h4 className="font-display font-black uppercase tracking-widest text-sm text-[#D8ED55] mt-6 mb-3">Get the drop list</h4>
            {done ? (
              <p className="flex items-center gap-2 text-[#D8ED55] font-bold"><Check size={18} /> You&apos;re on the list. See you at first chair.</p>
            ) : (
              <form onSubmit={submit} className="flex gap-2">
                <input value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="your@email.com" className="flex-1 min-w-0 bg-white/10 border border-white/20 rounded-full px-4 py-3 placeholder:text-white/40 focus:outline-none focus:border-[#D8ED55]" />
                <button className="bg-[#FF5263] hover:bg-[#D8ED55] hover:text-[#35152F] transition-colors rounded-full px-4 grid place-items-center" aria-label="Subscribe"><ArrowRight size={18} /></button>
              </form>
            )}
            {err && <p className="text-[#FF5263] text-sm mt-2">{err}</p>}
          </div>
        </div>
        <div className="pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/40 uppercase tracking-widest">
          <span>© {new Date().getFullYear()} Powder Hound. All rights reserved.</span>
          <span className="flex gap-6"><a href="#" className="hover:text-white">Privacy Policy</a><a href="#" className="hover:text-white">Terms</a></span>
        </div>
      </div>
    </footer>
  );
}
