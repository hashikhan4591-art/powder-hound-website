"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Truck, RotateCcw, ShieldCheck, Check } from "lucide-react";
import { COLOR_HEX, FALLBACK_PRODUCTS, type Product } from "@/lib/products";
import { useCart } from "@/lib/cart";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { add } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [size, setSize] = useState("M");
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    fetch(`/api/products?slug=${slug}`).then(r => r.json()).then(row => {
      const p = row && row.slug ? { ...row, price: Number(row.price), compareAt: row.compareAt ? Number(row.compareAt) : null } : FALLBACK_PRODUCTS.find(x => x.slug === slug) || null;
      setProduct(p as Product | null);
      if (p) { setColor(p.colors[0] || "Chalk White"); setSize(p.sizes.includes("M") ? "M" : p.sizes[0]); }
    }).catch(() => {
      const p = FALLBACK_PRODUCTS.find(x => x.slug === slug) || null;
      setProduct(p); if (p) { setColor(p.colors[0]); setSize("M"); }
    });
  }, [slug]);

  if (!product) return <div className="max-w-7xl mx-auto px-4 py-24 text-center"><p className="font-display font-black text-2xl">Loading...</p><Link href="/shop" className="underline font-bold mt-4 inline-block">Back to shop</Link></div>;

  const images = [product.image, product.altImage].filter(Boolean) as string[];
  const related = FALLBACK_PRODUCTS.filter(p => p.category === product.category && p.slug !== product.slug).slice(0, 4);
  const doAdd = () => { add({ slug: product.slug, name: product.name, price: Number(product.price), image: product.image, size, color, qty }); setAdded(true); setTimeout(() => setAdded(false), 1600); };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/shop" className="inline-flex items-center gap-2 font-bold text-sm uppercase tracking-widest text-[#35152F]/60 hover:text-[#FF5263] mb-8"><ArrowLeft size={16} /> Back to shop</Link>
      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <div className="relative rounded-[2rem] overflow-hidden border-4 border-[#35152F] bg-[#D9C8F2] aspect-[4/5]">
            <img src={images[img]} alt={product.name} className="w-full h-full object-cover" />
            {product.badge && <span className="absolute top-4 left-4 bg-[#D8ED55] text-[#35152F] text-xs font-black tracking-widest px-4 py-2 rounded-full border-2 border-[#35152F]">{product.badge}</span>}
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 mt-4">
              {images.map((src, i) => <button key={i} onClick={() => setImg(i)} className={`w-24 h-28 rounded-2xl overflow-hidden border-4 ${img === i ? "border-[#FF5263]" : "border-[#35152F]/20"}`}><img src={src} alt="" className="w-full h-full object-cover" /></button>)}
            </div>
          )}
        </div>
        <div>
          <p className="font-black tracking-[0.3em] text-xs text-[#FF5263] uppercase">{product.category === "tshirts" ? "T-Shirts" : product.category === "longsleeve" ? "Long Sleeves" : "Hoodies"}</p>
          <h1 className="font-display font-black text-4xl sm:text-5xl leading-none mt-2 text-[#35152F]">{product.name}</h1>
          <div className="flex items-center gap-3 mt-4">
            <span className="font-display font-black text-3xl text-[#35152F]">${Number(product.price).toFixed(2)}</span>
            {product.compareAt && <span className="text-lg text-[#35152F]/40 line-through">${Number(product.compareAt).toFixed(2)}</span>}
            <span className={`text-xs font-black px-3 py-1 rounded-full ${product.stock <= 10 ? "bg-[#FF5263] text-white" : "bg-[#D8ED55] text-[#35152F]"}`}>{product.stock <= 10 ? `Only ${product.stock} left` : "In stock"}</span>
          </div>
          <p className="mt-5 text-[#35152F]/70 leading-relaxed">{product.description}</p>

          <div className="mt-7">
            <p className="font-display font-black uppercase tracking-widest text-sm mb-3">Color — {color}</p>
            <div className="flex gap-2">
              {product.colors.map(c => <button key={c} onClick={() => setColor(c)} aria-label={c} className={`w-10 h-10 rounded-full border-4 ${color === c ? "border-[#FF5263] scale-110" : "border-[#35152F]/15"}`} style={{ background: COLOR_HEX[c] || "#ccc" }} />)}
            </div>
          </div>
          <div className="mt-6">
            <p className="font-display font-black uppercase tracking-widest text-sm mb-3">Size</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => <button key={s} onClick={() => setSize(s)} className={`min-w-12 px-4 py-3 rounded-full border-2 font-bold ${size === s ? "bg-[#35152F] text-[#F6F0E7] border-[#35152F]" : "border-[#35152F]/20 hover:border-[#35152F]"}`}>{s}</button>)}
            </div>
          </div>
          <div className="mt-6 flex items-center gap-4">
            <p className="font-display font-black uppercase tracking-widest text-sm">Qty</p>
            <div className="flex items-center gap-3 bg-white border-2 border-[#35152F] rounded-full px-3 py-2">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease"><Minus size={16} /></button>
              <span className="font-black w-6 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="Increase"><Plus size={16} /></button>
            </div>
          </div>
          <button onClick={doAdd} className={`mt-8 w-full py-5 rounded-full font-display font-black uppercase tracking-widest text-lg flex items-center justify-center gap-3 transition-all ${added ? "bg-[#D8ED55] text-[#35152F]" : "bg-[#FF5263] text-white hover:bg-[#35152F]"}`}>
            {added ? <><Check size={22} /> Added to cart</> : <><ShoppingBag size={22} /> Add to cart — ${(Number(product.price) * qty).toFixed(2)}</>}
          </button>
          <div className="grid grid-cols-3 gap-3 mt-8">
            {[[Truck, "Free ship $75+"], [RotateCcw, "30-day returns"], [ShieldCheck, "Secure checkout"]].map(([Icon, label]) => {
              const I = Icon as typeof Truck;
              return <div key={label as string} className="bg-white border-2 border-[#35152F] rounded-2xl p-3 text-center"><I size={20} className="mx-auto text-[#FF5263]" /><p className="text-xs font-bold mt-2">{label as string}</p></div>;
            })}
          </div>
          <div className="mt-8 bg-[#35152F] text-[#F6F0E7] rounded-2xl p-5">
            <p className="font-display font-black uppercase tracking-widest text-sm text-[#D8ED55] mb-2">Print-on-demand</p>
            <p className="text-sm text-white/70 leading-relaxed">Every piece is printed to order and ships in 3–5 business days. No waste, no overstock — just your gear, made for you.</p>
          </div>
        </div>
      </div>
      <div className="mt-20">
        <h2 className="font-display font-black text-3xl text-[#35152F] mb-8">YOU MAY ALSO <span className="text-[#FF5263]">CARVE</span></h2>
        <Reveal><div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">{related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}</div></Reveal>
      </div>
    </div>
  );
}
