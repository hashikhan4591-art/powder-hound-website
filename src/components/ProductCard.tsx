"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus, Eye } from "lucide-react";
import { COLOR_HEX, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useCart();
  const [hover, setHover] = useState(false);
  const [size, setSize] = useState("M");
  const [color, setColor] = useState(product.colors[0] || "Chalk White");
  const [added, setAdded] = useState(false);
  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault(); e.stopPropagation();
    add({ slug: product.slug, name: product.name, price: Number(product.price), image: product.image, size, color, qty: 1 });
    setAdded(true); setTimeout(() => setAdded(false), 1400);
  };
  return (
    <div className="reveal group bg-white rounded-3xl border-2 border-[#35152F] overflow-hidden hover:shadow-[8px_8px_0_#35152F] transition-all duration-300 hover:-translate-y-1" style={{ transitionDelay: `${(index % 4) * 60}ms` }}>
      <Link href={`/shop/${product.slug}`} className="block relative aspect-[4/5] overflow-hidden bg-[#D9C8F2]" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <img src={product.image} alt={product.name} loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${hover ? "opacity-0 scale-105" : "opacity-100"}`} />
        {product.altImage && <img src={product.altImage} alt={`${product.name} alternate view`} loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${hover ? "opacity-100 scale-100" : "opacity-0 scale-105"}`} />}
        {product.badge && <span className="absolute top-3 left-3 bg-[#D8ED55] text-[#35152F] text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full border-2 border-[#35152F]">{product.badge}</span>}
        {product.stock <= 10 && <span className="absolute top-3 right-3 bg-[#FF5263] text-white text-[10px] font-black tracking-widest px-3 py-1.5 rounded-full">ONLY {product.stock} LEFT</span>}
        <span className="absolute bottom-3 right-3 w-10 h-10 bg-[#F6F0E7] border-2 border-[#35152F] rounded-full grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity"><Eye size={16} /></span>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <Link href={`/shop/${product.slug}`} className="font-display font-black text-lg leading-tight text-[#35152F] hover:text-[#FF5263]">{product.name}</Link>
          <div className="text-right shrink-0">
            <span className="font-display font-black text-lg text-[#35152F]">${Number(product.price).toFixed(0)}</span>
            {product.compareAt && <span className="block text-xs text-[#35152F]/40 line-through">${Number(product.compareAt).toFixed(0)}</span>}
          </div>
        </div>
        <div className="flex items-center gap-1.5 mt-3">
          {product.colors.map(c => (
            <button key={c} onClick={() => setColor(c)} aria-label={`Color ${c}`} className={`w-6 h-6 rounded-full border-2 ${color === c ? "border-[#FF5263] scale-110" : "border-[#35152F]/20"}`} style={{ background: COLOR_HEX[c] || "#ccc" }} />
          ))}
          <span className="text-xs text-[#35152F]/50 ml-1">{color}</span>
        </div>
        <div className="flex items-center gap-1.5 mt-3 flex-wrap">
          {product.sizes.slice(0, 6).map(s => (
            <button key={s} onClick={() => setSize(s)} className={`text-xs font-bold px-2.5 py-1.5 rounded-full border-2 transition-all ${size === s ? "bg-[#35152F] text-[#F6F0E7] border-[#35152F]" : "border-[#35152F]/15 text-[#35152F]/60 hover:border-[#35152F]"}`}>{s}</button>
          ))}
        </div>
        <button onClick={quickAdd} className={`mt-4 w-full py-3 rounded-full font-display font-black uppercase tracking-widest text-sm flex items-center justify-center gap-2 transition-all ${added ? "bg-[#D8ED55] text-[#35152F]" : "bg-[#FF5263] text-white hover:bg-[#35152F]"}`}>
          <Plus size={16} strokeWidth={3} /> {added ? "Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
