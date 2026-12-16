import Link from "next/link";
import { ArrowDown, ArrowRight, Snowflake, Wind, Mountain } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { FALLBACK_PRODUCTS } from "@/lib/products";

export const dynamic = "force-dynamic";

const HERO_VIDEO = "https://videos.pexels.com/video-files/36276485/15383015_3840_2160_50fps.mp4";
const HERO_POSTER = "https://images.pexels.com/photos/10987692/pexels-photo-10987692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920";

const CAT_IMAGES = {
  tshirts: "https://images.pexels.com/photos/8148577/pexels-photo-8148577.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  longsleeve: "https://images.pexels.com/photos/9558699/pexels-photo-9558699.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
  hoodies: "https://images.pexels.com/photos/7455689/pexels-photo-7455689.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
};

const LIFESTYLE = [
  "https://images.pexels.com/photos/33413116/pexels-photo-33413116.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/31676533/pexels-photo-31676533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/15318901/pexels-photo-15318901.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
  "https://images.pexels.com/photos/32261501/pexels-photo-32261501.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
];

export default async function HomePage() {
  let products = FALLBACK_PRODUCTS;
  try {
    const { db } = await import("@/db");
    const { products: table } = await import("@/db/schema");
    const rows = await db.select().from(table);
    if (rows.length > 0) products = rows.map(r => ({ ...r, price: Number(r.price), compareAt: r.compareAt ? Number(r.compareAt) : null })) as typeof FALLBACK_PRODUCTS;
  } catch {}
  const featured = products.filter(p => p.featured).slice(0, 8);
  const show = featured.length >= 4 ? featured : products.slice(0, 8);

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-[#35152F]">
        <video autoPlay muted loop playsInline poster={HERO_POSTER} className="absolute inset-0 w-full h-full object-cover opacity-70">
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#35152F] via-[#35152F]/40 to-transparent" />
        <div className="absolute top-24 right-4 sm:right-10 rotate-90 origin-right font-display font-black text-[#D8ED55] tracking-[0.4em] text-xs hidden sm:block">EST. 2024 — AUSTIN, TX</div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-16 pt-40 w-full">
          <div className="flex items-center gap-3 mb-5">
            <span className="bg-[#D8ED55] text-[#35152F] font-black text-xs tracking-widest px-3 py-1.5 rounded-full border-2 border-[#35152F]">NEW DROP — DEEP SEASON</span>
            <span className="hidden sm:flex items-center gap-1 text-[#F6F0E7]/80 text-xs font-bold tracking-widest"><Snowflake size={14} /> 36 DESIGNS</span>
          </div>
          <h1 className="font-display font-black text-[#F6F0E7] leading-[0.85] text-[clamp(3.5rem,11vw,9rem)]">
            MADE FOR<br /><span className="text-[#FF5263]">THE DEEP</span><span className="text-[#D8ED55]">.</span>
          </h1>
          <p className="mt-5 text-[#F6F0E7]/80 text-lg sm:text-xl max-w-xl leading-relaxed">Mountain state of mind. Everyday attitude. Gear for those who live beyond the slopes.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/shop" className="group bg-[#FF5263] text-white font-display font-black uppercase tracking-widest px-8 py-4 rounded-full border-2 border-[#F6F0E7] hover:bg-[#D8ED55] hover:text-[#35152F] transition-all flex items-center gap-2">Shop the Collection <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></Link>
            <Link href="/story" className="bg-transparent text-[#F6F0E7] font-display font-black uppercase tracking-widest px-8 py-4 rounded-full border-2 border-[#F6F0E7]/60 hover:border-[#D8ED55] hover:text-[#D8ED55] transition-all">Explore Powder Hound</Link>
          </div>
          <div className="mt-12 flex items-center gap-3 text-[#F6F0E7]/60 text-xs font-bold tracking-[0.3em] uppercase">
            <span className="w-6 h-10 rounded-full border-2 border-[#F6F0E7]/40 flex justify-center pt-2"><span className="w-1.5 h-1.5 rounded-full bg-[#D8ED55] animate-scrolldot" /></span>
            Scroll to carve <ArrowDown size={14} className="animate-bounce" />
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="bg-[#D8ED55] border-y-4 border-[#35152F] overflow-hidden py-3 -rotate-1 scale-[1.02] relative z-10">
        <div className="flex whitespace-nowrap animate-marquee font-display font-black text-xl sm:text-2xl uppercase text-[#35152F]">
          {[0, 1].map(n => <span key={n} className="flex shrink-0">{["Chase the Powder", "Keep the Feeling", "Made for the Deep", "Mountain State of Mind", "Chase the Powder", "Keep the Feeling"].map((t, i) => <span key={i} className="mx-6 flex items-center gap-6">{t} <Snowflake size={20} /></span>)}</span>)}
        </div>
      </div>

      {/* BRAND INTRO */}
      <section className="bg-[#F6F0E7] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="reveal grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="font-black tracking-[0.3em] text-xs text-[#FF5263] uppercase mb-4 flex items-center gap-2"><Wind size={14} /> The Brand</p>
                <h2 className="font-display font-black leading-[0.9] text-[clamp(2.4rem,6vw,5rem)] text-[#35152F]">THE MOUNTAINS DON&apos;T DEFINE US. <span className="text-stroke text-[#35152F]">THEY INSPIRE US.</span></h2>
                <p className="mt-6 text-lg text-[#35152F]/70 leading-relaxed max-w-xl">Powder Hound was born in a garage in Austin — far from any slope, close to a dream. We make heavyweight streetwear for people who carry the mountain with them: to the city, to the office, to the fireside. Every graphic starts as a hand-drawn fall line.</p>
                <div className="mt-8 flex gap-8">
                  {[["36", "Designs"], ["400gsm", "Heavy fleece"], ["3–5", "Day shipping"]].map(([n, l]) => (
                    <div key={l}><p className="font-display font-black text-3xl text-[#FF5263]">{n}</p><p className="text-xs font-bold uppercase tracking-widest text-[#35152F]/50">{l}</p></div>
                  ))}
                </div>
                <Link href="/story" className="mt-8 inline-flex items-center gap-2 font-display font-black uppercase tracking-widest text-[#35152F] border-b-4 border-[#D8ED55] pb-1 hover:text-[#FF5263]">Read our story <ArrowRight size={16} /></Link>
              </div>
              <div className="lg:col-span-5 relative">
                <div className="rounded-[2rem] overflow-hidden border-4 border-[#35152F] shadow-[10px_10px_0_#35152F] rotate-2">
                  <img src="https://images.pexels.com/photos/10987692/pexels-photo-10987692.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Skier in deep powder" className="w-full h-80 object-cover" />
                </div>
                <div className="absolute -bottom-6 -left-4 bg-[#35152F] text-[#F6F0E7] rounded-2xl px-5 py-4 -rotate-3 border-2 border-[#D8ED55]">
                  <p className="font-display font-black text-2xl leading-none">EST. 2024</p>
                  <p className="text-xs text-white/60 tracking-widest uppercase mt-1">Austin, Texas</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-[#D9C8F2] py-20 border-y-4 border-[#35152F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="reveal flex flex-wrap items-end justify-between gap-4 mb-10">
              <h2 className="font-display font-black text-[clamp(2.2rem,5vw,4rem)] leading-none text-[#35152F]">SHOP BY<br />CATEGORY</h2>
              <Link href="/shop" className="font-display font-black uppercase tracking-widest border-2 border-[#35152F] rounded-full px-6 py-3 hover:bg-[#35152F] hover:text-[#F6F0E7] transition-all flex items-center gap-2">View all <ArrowRight size={16} /></Link>
            </div>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-6">
            {([
              { cat: "tshirts", title: "T-Shirts", sub: "12 designs · from $35", bg: "bg-[#FF5263]" },
              { cat: "longsleeve", title: "Long Sleeves", sub: "10 designs · from $51", bg: "bg-[#35152F]" },
              { cat: "hoodies", title: "Hoodies", sub: "14 designs · from $80", bg: "bg-[#D8ED55]" },
            ] as const).map((c, i) => (
              <Reveal key={c.cat}>
                <Link href={`/shop?cat=${c.cat}`} className="reveal group block relative rounded-[2rem] overflow-hidden border-4 border-[#35152F] aspect-[3/4] hover:shadow-[10px_10px_0_#35152F] transition-all hover:-translate-y-1">
                  <img src={CAT_IMAGES[c.cat as keyof typeof CAT_IMAGES]} alt={c.title} loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#35152F]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <span className={`${c.bg} ${c.cat === "hoodies" ? "text-[#35152F]" : "text-white"} text-[10px] font-black tracking-widest px-3 py-1 rounded-full`}>{c.sub}</span>
                    <h3 className="font-display font-black text-4xl text-[#F6F0E7] mt-3 uppercase">{c.title}</h3>
                    <p className="text-[#F6F0E7]/70 text-sm flex items-center gap-2 mt-1 group-hover:gap-4 transition-all">Shop now <ArrowRight size={16} /></p>
                  </div>
                  <span className="absolute top-5 right-5 font-display font-black text-6xl text-white/20">0{i + 1}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="bg-[#F6F0E7] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="reveal text-center mb-12">
              <p className="font-black tracking-[0.3em] text-xs text-[#FF5263] uppercase mb-3">Hand-picked</p>
              <h2 className="font-display font-black text-[clamp(2.2rem,5vw,4rem)] leading-none text-[#35152F]">FEATURED <span className="text-[#FF5263]">DROPS</span></h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {show.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </Reveal>
          <div className="text-center mt-12">
            <Link href="/shop" className="inline-flex items-center gap-2 bg-[#35152F] text-[#F6F0E7] font-display font-black uppercase tracking-widest px-10 py-4 rounded-full hover:bg-[#FF5263] transition-colors">Shop all 36 designs <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* LIFESTYLE */}
      <section className="relative py-28 overflow-hidden bg-[#35152F]">
        <div className="absolute inset-0 opacity-30">
          <img src={LIFESTYLE[3]} alt="Snow mountains at dusk" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#35152F] via-transparent to-[#35152F]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="reveal text-center mb-14">
              <Mountain className="mx-auto text-[#D8ED55] mb-4" size={36} />
              <h2 className="font-display font-black text-[#F6F0E7] leading-[0.9] text-[clamp(2.4rem,7vw,5.5rem)]">CHASE THE POWDER.<br /><span className="text-[#D8ED55]">KEEP THE FEELING.</span></h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {LIFESTYLE.map((src, i) => (
              <Reveal key={i}>
                <div className={`reveal rounded-3xl overflow-hidden border-2 border-[#F6F0E7]/20 ${i % 2 ? "lg:mt-10" : ""} hover:border-[#D8ED55] transition-colors`}>
                  <img src={src} alt="Mountain lifestyle" loading="lazy" className="w-full h-64 lg:h-80 object-cover hover:scale-110 transition-transform duration-700" />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="reveal text-center text-[#F6F0E7]/60 mt-12 max-w-2xl mx-auto leading-relaxed">This is more than apparel. It&apos;s a reminder — of first tracks, of cold air on your face, of the crew waiting at the top. Wear it anywhere. Carry it everywhere.</p>
          </Reveal>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="bg-[#FF5263] py-16 border-y-4 border-[#35152F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-8">
          <h2 className="font-display font-black text-[#F6F0E7] text-[clamp(2rem,5vw,3.5rem)] leading-none text-center lg:text-left">READY TO CARVE<br />YOUR OWN LINE?</h2>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/shop" className="bg-[#35152F] text-[#F6F0E7] font-display font-black uppercase tracking-widest px-8 py-4 rounded-full hover:bg-[#D8ED55] hover:text-[#35152F] transition-colors">Shop now</Link>
            <Link href="/story" className="bg-transparent text-[#F6F0E7] font-display font-black uppercase tracking-widest px-8 py-4 rounded-full border-2 border-[#F6F0E7] hover:bg-[#F6F0E7] hover:text-[#35152F] transition-colors">Our story</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
