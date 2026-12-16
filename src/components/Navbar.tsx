"use client";
import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Menu, X, Mountain } from "lucide-react";
import { useCart } from "@/lib/cart";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop All" },
  { href: "/shop?cat=tshirts", label: "T-Shirts" },
  { href: "/shop?cat=longsleeve", label: "Long Sleeves" },
  { href: "/shop?cat=hoodies", label: "Hoodies" },
  { href: "/story", label: "Our Story" },
];

export default function Navbar() {
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="bg-[#35152F] text-[#F6F0E7] text-[11px] tracking-[0.2em] uppercase text-center py-2 px-4 font-semibold">
        Free shipping over $75 · Print-on-demand · Ships in 3–5 days
      </div>
      <nav className="bg-[#F6F0E7]/90 backdrop-blur-xl border-b-2 border-[#35152F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-9 h-9 bg-[#FF5263] text-[#F6F0E7] grid place-items-center rounded-full group-hover:rotate-12 transition-transform"><Mountain size={20} strokeWidth={2.5} /></span>
            <span className="font-display font-black text-xl tracking-tight text-[#35152F]">POWDER<span className="text-[#FF5263]">HOUND</span></span>
          </Link>
          <div className="hidden lg:flex items-center gap-7">
            {LINKS.map(l => <Link key={l.label} href={l.href} className="text-sm font-bold tracking-wide text-[#35152F] hover:text-[#FF5263] transition-colors uppercase">{l.label}</Link>)}
          </div>
          <div className="flex items-center gap-2">
            <Link href="/admin" className="hidden sm:block text-xs font-bold uppercase tracking-widest text-[#35152F]/60 hover:text-[#35152F] mr-2">Admin</Link>
            <button onClick={() => setOpen(true)} className="relative w-11 h-11 grid place-items-center rounded-full bg-[#35152F] text-[#F6F0E7] hover:bg-[#FF5263] transition-colors" aria-label="Open cart">
              <ShoppingBag size={20} />
              {count > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D8ED55] text-[#35152F] text-[11px] font-black grid place-items-center">{count}</span>}
            </button>
            <button onClick={() => setMenu(!menu)} className="lg:hidden w-11 h-11 grid place-items-center rounded-full border-2 border-[#35152F] text-[#35152F]" aria-label="Menu">
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menu && (
          <div className="lg:hidden border-t-2 border-[#35152F] bg-[#F6F0E7] px-6 py-4 flex flex-col gap-1">
            {LINKS.map(l => <Link key={l.label} href={l.href} onClick={() => setMenu(false)} className="py-3 font-display font-black text-2xl uppercase text-[#35152F] border-b border-[#35152F]/10">{l.label}</Link>)}
            <Link href="/admin" onClick={() => setMenu(false)} className="py-3 font-bold uppercase tracking-widest text-[#35152F]/60">Admin</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
