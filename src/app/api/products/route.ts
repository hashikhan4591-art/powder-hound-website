import { NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { FALLBACK_PRODUCTS } from "@/lib/products";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");
  const cat = url.searchParams.get("cat");
  try {
    let rows = await db.select().from(products);
    if (rows.length === 0) rows = FALLBACK_PRODUCTS as unknown as typeof rows;
    if (slug) {
      const one = rows.find(r => r.slug === slug);
      return NextResponse.json(one ?? null);
    }
    if (cat) rows = rows.filter(r => r.category === cat);
    return NextResponse.json(rows);
  } catch {
    let rows = FALLBACK_PRODUCTS;
    if (slug) return NextResponse.json(rows.find(r => r.slug === slug) ?? null);
    if (cat) rows = rows.filter(r => r.category === cat);
    return NextResponse.json(rows);
  }
}

export async function POST(req: Request) {
  const body = await req.json();
  const slug = body.slug || body.name?.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `product-${Date.now()}`;
  const [row] = await db.insert(products).values({
    slug, name: body.name, category: body.category || "tshirts",
    price: String(body.price), compareAt: body.compareAt ? String(body.compareAt) : null,
    description: body.description || "", image: body.image, altImage: body.altImage || null,
    colors: body.colors || ["Chalk White"], sizes: body.sizes || ["S", "M", "L", "XL"],
    badge: body.badge || null, stock: Number(body.stock ?? 20), featured: Boolean(body.featured),
  }).returning();
  return NextResponse.json(row, { status: 201 });
}

export async function PUT(req: Request) {
  const body = await req.json();
  if (!body.id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const [row] = await db.update(products).set({
    name: body.name, category: body.category, price: String(body.price),
    compareAt: body.compareAt ? String(body.compareAt) : null,
    description: body.description, image: body.image, altImage: body.altImage || null,
    colors: body.colors, sizes: body.sizes, badge: body.badge || null,
    stock: Number(body.stock), featured: Boolean(body.featured),
  }).where(eq(products.id, Number(body.id))).returning();
  return NextResponse.json(row);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();
  await db.delete(products).where(eq(products.id, Number(id)));
  return NextResponse.json({ ok: true });
}
