import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const search = searchParams.get("search") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const lowStock = searchParams.get("lowStock") === "true";

  const where: Record<string, unknown> = {};

  if (search) {
    where.OR = [
      { name: { contains: search } },
      { sku: { contains: search } },
      { description: { contains: search } },
    ];
  }

  if (categoryId) {
    where.categoryId = categoryId;
  }

  if (lowStock) {
    where.quantity = { lte: prisma.item.fields?.minStock } as unknown;
    // For SQLite we need raw comparison, so use a different approach
    delete where.quantity;
  }

  const items = await prisma.item.findMany({
    where,
    include: { category: true },
    orderBy: { updatedAt: "desc" },
  });

  const result = lowStock
    ? items.filter((item) => item.quantity <= item.minStock)
    : items;

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, description, sku, quantity, price, minStock, categoryId } =
    body;

  if (!name?.trim()) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }
  if (!sku?.trim()) {
    return NextResponse.json({ error: "SKU is required" }, { status: 400 });
  }
  if (!categoryId) {
    return NextResponse.json(
      { error: "Category is required" },
      { status: 400 }
    );
  }

  const existingSku = await prisma.item.findUnique({
    where: { sku: sku.trim() },
  });
  if (existingSku) {
    return NextResponse.json(
      { error: "An item with this SKU already exists" },
      { status: 409 }
    );
  }

  const item = await prisma.item.create({
    data: {
      name: name.trim(),
      description: description?.trim() || "",
      sku: sku.trim(),
      quantity: Number(quantity) || 0,
      price: Number(price) || 0,
      minStock: Number(minStock) || 0,
      categoryId,
    },
    include: { category: true },
  });
  return NextResponse.json(item, { status: 201 });
}
