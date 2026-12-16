"use client";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Package, ShoppingBag, X } from "lucide-react";
import { FALLBACK_PRODUCTS, type Product } from "@/lib/products";

const EMPTY = { name: "", category: "tshirts", price: "", compareAt: "", description: "", image: "", altImage: "", colors: "Chalk White", sizes: "S,M,L,XL", badge: "", stock: "20", featured: false };

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Record<string, unknown>[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState<number | null>(null);
  const [msg, setMsg] = useState("");
  const [tab, setTab] = useState<"products" | "orders">("products");

  const load = () => {
    fetch("/api/products").then(r => r.json()).then(rows => {
      const list = Array.isArray(rows) && rows.length > 0 ? rows : FALLBACK_PRODUCTS;
      setProducts(list.map((r: Record<string, unknown>) => ({ ...r, price: Number(r.price), compareAt: r.compareAt ? Number(r.compareAt) : null })) as Product[]);
    });
    fetch("/api/orders").then(r => r.json()).then(setOrders).catch(() => {});
  };
  useEffect(() => { load(); }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg("");
    const payload = { ...form, price: Number(form.price), compareAt: form.compareAt ? Number(form.compareAt) : null, stock: Number(form.stock), colors: form.colors.split(",").map(s => s.trim()).filter(Boolean), sizes: form.sizes.split(",").map(s => s.trim()).filter(Boolean), badge: form.badge || null, id: editing };
    const r = await fetch("/api/products", { method: editing ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (r.ok) { setMsg(editing ? "Product updated." : "Product added."); setForm(EMPTY); setEditing(null); load(); }
    else setMsg("Save failed. Check fields.");
  };

  const del = async (id: number) => { if (!confirm("Delete this product?")) return; await fetch("/api/products", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) }); load(); };
  const edit = (p: Product) => { setEditing(p.id); setForm({ name: p.name, category: p.category, price: String(p.price), compareAt: p.compareAt ? String(p.compareAt) : "", description: p.description, image: p.image, altImage: p.altImage || "", colors: p.colors.join(","), sizes: p.sizes.join(","), badge: p.badge || "", stock: String(p.stock), featured: p.featured }); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const input = "w-full border-2 border-[#35152F]/20 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#FF5263] bg-white";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="font-black tracking-[0.3em] text-xs text-[#FF5263] uppercase">Store Manager</p>
          <h1 className="font-display font-black text-5xl text-[#35152F]">ADMIN <span className="text-[#FF5263]">PANEL</span></h1>
          <p className="text-[#35152F]/60 mt-2">Add, edit, or remove merchandise without touching code. Changes go live instantly.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setTab("products")} className={`flex items-center gap-2 font-display font-black uppercase tracking-widest text-sm px-5 py-3 rounded-full border-2 border-[#35152F] ${tab === "products" ? "bg-[#35152F] text-[#F6F0E7]" : "bg-white"}`}><Package size={16} /> Products ({products.length})</button>
          <button onClick={() => setTab("orders")} className={`flex items-center gap-2 font-display font-black uppercase tracking-widest text-sm px-5 py-3 rounded-full border-2 border-[#35152F] ${tab === "orders" ? "bg-[#35152F] text-[#F6F0E7]" : "bg-white"}`}><ShoppingBag size={16} /> Orders ({orders.length})</button>
        </div>
      </div>

      {tab === "products" ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <form onSubmit={submit} className="bg-white border-2 border-[#35152F] rounded-3xl p-6 h-fit space-y-3">
            <h2 className="font-display font-black text-xl uppercase tracking-widest flex items-center gap-2">{editing ? <><Pencil size={18} /> Edit product</> : <><Plus size={18} /> Add product</>}</h2>
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Product name *" className={input} />
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className={input}>
              <option value="tshirts">T-Shirts</option><option value="longsleeve">Long Sleeves</option><option value="hoodies">Hoodies</option>
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input required type="number" step="0.01" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} placeholder="Price *" className={input} />
              <input type="number" step="0.01" value={form.compareAt} onChange={e => setForm({ ...form, compareAt: e.target.value })} placeholder="Compare-at" className={input} />
            </div>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Description" rows={3} className={input} />
            <input required value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} placeholder="Image URL *" className={input} />
            <input value={form.altImage} onChange={e => setForm({ ...form, altImage: e.target.value })} placeholder="Alternate image URL" className={input} />
            <input value={form.colors} onChange={e => setForm({ ...form, colors: e.target.value })} placeholder="Colors (comma separated)" className={input} />
            <input value={form.sizes} onChange={e => setForm({ ...form, sizes: e.target.value })} placeholder="Sizes (comma separated)" className={input} />
            <div className="grid grid-cols-2 gap-3">
              <input value={form.badge} onChange={e => setForm({ ...form, badge: e.target.value })} placeholder="Badge (e.g. NEW)" className={input} />
              <input type="number" value={form.stock} onChange={e => setForm({ ...form, stock: e.target.value })} placeholder="Stock" className={input} />
            </div>
            <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={form.featured} onChange={e => setForm({ ...form, featured: e.target.checked })} className="w-4 h-4 accent-[#FF5263]" /> Featured product</label>
            {msg && <p className="text-sm font-bold text-[#FF5263]">{msg}</p>}
            <div className="flex gap-2">
              <button className="flex-1 bg-[#FF5263] text-white font-display font-black uppercase tracking-widest py-3 rounded-full hover:bg-[#35152F] transition-colors">{editing ? "Update" : "Add product"}</button>
              {editing && <button type="button" onClick={() => { setEditing(null); setForm(EMPTY); }} className="px-4 border-2 border-[#35152F] rounded-full" aria-label="Cancel"><X size={16} /></button>}
            </div>
          </form>
          <div className="lg:col-span-2 space-y-3">
            {products.map(p => (
              <div key={p.id} className="flex items-center gap-4 bg-white border-2 border-[#35152F] rounded-2xl p-3">
                <img src={p.image} alt="" className="w-14 h-16 object-cover rounded-xl" />
                <div className="flex-1 min-w-0">
                  <p className="font-display font-black truncate">{p.name}</p>
                  <p className="text-xs text-[#35152F]/50">{p.category} · ${Number(p.price).toFixed(2)} · Stock {p.stock} {p.featured && "· Featured"}</p>
                </div>
                <button onClick={() => edit(p)} className="w-9 h-9 grid place-items-center rounded-full border-2 border-[#35152F] hover:bg-[#D8ED55]" aria-label="Edit"><Pencil size={14} /></button>
                <button onClick={() => del(p.id)} className="w-9 h-9 grid place-items-center rounded-full border-2 border-[#35152F] hover:bg-[#FF5263] hover:text-white" aria-label="Delete"><Trash2 size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.length === 0 ? <p className="bg-white border-2 border-dashed border-[#35152F]/30 rounded-3xl p-10 text-center font-bold text-[#35152F]/50">No orders yet. Place a test order at checkout.</p> :
            orders.map((o, i) => (
              <div key={i} className="bg-white border-2 border-[#35152F] rounded-2xl p-5">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-display font-black">Order #{String(o.id)} — {String(o.customerName)}</p>
                  <span className="bg-[#D8ED55] text-xs font-black px-3 py-1 rounded-full">{String(o.status)}</span>
                </div>
                <p className="text-sm text-[#35152F]/60 mt-1">{String(o.email)} · {String(o.address)}</p>
                <p className="text-sm mt-2">{(o.items as { name: string; qty: number }[]).map(it => `${it.name} ×${it.qty}`).join(", ")}</p>
                <p className="font-display font-black mt-2">Total ${Number(o.total).toFixed(2)}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
