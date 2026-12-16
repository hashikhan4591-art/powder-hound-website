"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { FALLBACK_PRODUCTS, type Product } from "@/lib/products";

function ShopInner() {
  const params = useSearchParams();
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [cat, setCat] = useState(params.get("cat") || "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    fetch("/api/products").then(r => r.json()).then(rows => {
      if (Array.isArray(rows) && rows.length > 0) setProducts(rows.map((r: Record<string, unknown>) => ({ ...r, price: Number(r.price), compareAt: r.compareAt ? Number(r.compareAt) : null })) as Product[]);
    }).catch(() => {});
  }, []);

  useEffect(() => { const c = params.get("cat"); if (c) setCat(c); }, [params]);

  const filtered = useMemo(() => {
    let list = products.filter(p => (cat === "all" || p.category === cat) && (p.name.toLowerCase().includes(query.toLowerCase()) || p.description.toLowerCase().includes(query.toLowerCase())));
    if (sort === "price-low") list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    if (sort === "price-high") list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, cat, query, sort]);

  const tabs = [["all", "Shop All"], ["tshirts", "T-Shirts"], ["longsleeve", "Long Sleeves"], ["hoodies", "Hoodies"]] as const;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <Reveal>
        <div className="reveal mb-8">
          <p className="font-black tracking-[0.3em] text-xs text-[#FF5263] uppercase mb-2">The Collection</p>
          <h1 className="font-display font-black text-[clamp(2.5rem,6vw,4.5rem)] leading-none text-[#35152F]">SHOP ALL <span className="text-stroke text-[#35152F]">36 DESIGNS</span></h1>
        </div>
      </Reveal>
      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {tabs.map(([v, l]) => (
            <button key={v} onClick={() => setCat(v)} className={`shrink-0 font-display font-black uppercase tracking-widest text-sm px-5 py-3 rounded-full border-2 border-[#35152F] transition-all ${cat === v ? "bg-[#35152F] text-[#F6F0E7]" : "bg-white text-[#35152F] hover:bg-[#D8ED55]"}`}>{l}</button>
          ))}
        </div>
        <div className="flex gap-2">
          <div className="relative flex-1 md:w-64">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#35152F]/40" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search designs..." className="w-full bg-white border-2 border-[#35152F] rounded-full pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5263]" />
          </div>
          <div className="relative">
            <SlidersHorizontal size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#35152F]/40 pointer-events-none" />
            <select value={sort} onChange={e => setSort(e.target.value)} className="appearance-none bg-white border-2 border-[#35152F] rounded-full pl-10 pr-8 py-3 text-sm font-bold focus:outline-none">
              <option value="featured">Featured</option><option value="price-low">Price ↑</option><option value="price-high">Price ↓</option><option value="name">A–Z</option>
            </select>
          </div>
        </div>
      </div>
      <p className="text-sm text-[#35152F]/50 mb-6 font-bold">{filtered.length} products</p>
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white border-2 border-dashed border-[#35152F]/30 rounded-3xl">
          <p className="font-display font-black text-2xl">No designs found.</p>
          <p className="text-[#35152F]/50 mt-2">Try a different search or category.</p>
        </div>
      ) : (
        <Reveal>
          <div className="reveal grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {filtered.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </Reveal>
      )}
    </div>
  );
}

export default function ShopPage() {
  return <Suspense fallback={<div className="p-12 text-center font-bold">Loading the mountain...</div>}><ShopInner /></Suspense>;
}
