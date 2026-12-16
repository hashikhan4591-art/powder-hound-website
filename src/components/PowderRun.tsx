"use client";
import { useEffect, useRef } from "react";

// Signature scroll-driven skier that carves diagonally down the page with a powder trail.
export default function PowderRun() {
  const ref = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current; const trail = trailRef.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        const isMobile = window.innerWidth < 768;
        // S-curve carve: x swings left/right, y travels top -> bottom
        const x = isMobile
          ? 62 + Math.sin(p * Math.PI * 4) * 10
          : 8 + p * 84 + Math.sin(p * Math.PI * 5) * 6;
        const y = 6 + p * 84;
        const rot = Math.cos(p * Math.PI * 5) * (isMobile ? 6 : 14);
        el.style.transform = `translate(${x}vw, ${y}vh) rotate(${rot}deg)`;
        el.style.opacity = p > 0.02 && p < 0.99 ? "1" : "0";
        if (trail) {
          const len = 1000;
          trail.style.strokeDashoffset = String(len * (1 - p));
        }
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 hidden md:block">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={trailRef} d="M 8 6 C 30 20, 70 30, 50 45 C 30 60, 70 75, 92 92" fill="none" stroke="#D9C8F2" strokeWidth="0.7" strokeDasharray="1000" strokeDashoffset="1000" strokeLinecap="round" opacity="0.55" />
      </svg>
      <div ref={ref} className="absolute top-0 left-0 w-16 h-16 opacity-0 transition-opacity duration-500 will-change-transform">
        <svg viewBox="0 0 64 64" className="w-full h-full drop-shadow-[0_4px_12px_rgba(53,21,47,0.35)]">
          <circle cx="32" cy="32" r="30" fill="#35152F" />
          <path d="M14 44 L26 26 L34 34 L44 18 L50 22 L40 40 L32 32 L22 48 Z" fill="#D8ED55" />
          <circle cx="44" cy="16" r="4" fill="#FF5263" />
          <path d="M10 50 Q20 46 30 50 T50 50" stroke="#F6F0E7" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
