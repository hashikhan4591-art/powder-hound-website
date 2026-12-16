import Link from "next/link";
import { ArrowRight, Mountain, Snowflake, Wind } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function StoryPage() {
  return (
    <div>
      <section className="relative py-28 bg-[#35152F] overflow-hidden">
        <img src="https://images.pexels.com/photos/33413116/pexels-photo-33413116.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Freeride skiing" className="absolute inset-0 w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#35152F] to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <Mountain className="mx-auto text-[#D8ED55] mb-5" size={40} />
          <h1 className="font-display font-black text-[#F6F0E7] leading-[0.9] text-[clamp(2.6rem,7vw,5.5rem)]">THE MOUNTAINS DON&apos;T DEFINE US.<br /><span className="text-[#FF5263]">THEY INSPIRE US.</span></h1>
          <p className="mt-6 text-[#F6F0E7]/70 text-lg max-w-2xl mx-auto">Our story — from a garage in Austin to a wardrobe for people who live beyond the slopes.</p>
        </div>
      </section>

      <section className="bg-[#F6F0E7] py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-14">
          {[
            { icon: Snowflake, title: "Born far from snow", body: "Powder Hound started in Austin, Texas — 1,000 miles from the nearest real slope. Founder Asher Novak grew up watching ski films on a borrowed projector, sketching fall lines in the margins of notebooks. The dream was simple: make clothing that carries that feeling into everyday life." },
            { icon: Wind, title: "Streetwear meets freeride", body: "We studied what made streetwear labels iconic — heavyweight fabrics, boxy cuts, graphics with attitude — and fused it with freeride culture. No technical shells, no logo soup. Just honest apparel with a mountain state of mind." },
            { icon: Mountain, title: "Printed to order, made to last", body: "Every piece is print-on-demand, so nothing goes to waste. Heavyweight 240–420gsm fabrics, garment-dyed and pre-shrunk. When you wear Powder Hound, you're wearing a piece made specifically for you — and built to outlast trends." },
          ].map((s, i) => (
            <Reveal key={s.title}>
              <div className={`reveal flex gap-6 ${i % 2 ? "lg:flex-row-reverse" : ""} items-start`}>
                <span className="shrink-0 w-14 h-14 rounded-full bg-[#FF5263] text-white grid place-items-center border-2 border-[#35152F]"><s.icon size={24} /></span>
                <div>
                  <h2 className="font-display font-black text-3xl text-[#35152F] mb-3">{s.title}</h2>
                  <p className="text-[#35152F]/70 leading-relaxed text-lg">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-[#D9C8F2] py-16 border-y-4 border-[#35152F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {["https://images.pexels.com/photos/31676533/pexels-photo-31676533.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", "https://images.pexels.com/photos/15318901/pexels-photo-15318901.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", "https://images.pexels.com/photos/35712874/pexels-photo-35712874.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200", "https://images.pexels.com/photos/32261501/pexels-photo-32261501.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"].map((src, i) => (
            <div key={i} className="rounded-3xl overflow-hidden border-2 border-[#35152F]"><img src={src} alt="Mountain" loading="lazy" className="w-full h-56 object-cover hover:scale-110 transition-transform duration-700" /></div>
          ))}
        </div>
      </section>

      <section className="bg-[#FF5263] py-16 text-center px-4">
        <h2 className="font-display font-black text-[#F6F0E7] text-[clamp(2rem,5vw,3.5rem)] leading-none">CHASE THE POWDER.<br />KEEP THE FEELING.</h2>
        <Link href="/shop" className="inline-flex items-center gap-2 mt-8 bg-[#35152F] text-[#F6F0E7] font-display font-black uppercase tracking-widest px-10 py-4 rounded-full hover:bg-[#D8ED55] hover:text-[#35152F] transition-colors">Shop the collection <ArrowRight size={18} /></Link>
      </section>
    </div>
  );
}
