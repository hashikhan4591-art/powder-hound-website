import { NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.name || !body.email || !body.address || !body.items?.length) {
    return NextResponse.json({ error: "Missing checkout fields" }, { status: 400 });
  }
  const total = body.items.reduce((a: number, b: { price: number; qty: number }) => a + b.price * b.qty, 0);
  const [order] = await db.insert(orders).values({
    customerName: body.name, email: body.email, address: body.address,
    total: String(total.toFixed(2)), items: body.items,
  }).returning();
  return NextResponse.json({ ok: true, orderId: order.id, total }, { status: 201 });
}

export async function GET() {
  const rows = await db.select().from(orders).orderBy(orders.id);
  return NextResponse.json(rows.slice(-50).reverse());
}
