import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const item = await prisma.item.findUnique({
    where: { id },
    include: { category: true },
  });
  if (!item) {
    return NextResponse.json({ error: "Item not found" }, { status: 404 });
  }
  return NextResponse.json(item);
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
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

  const existingSku = await prisma.item.findFirst({
    where: { sku: sku.trim(), NOT: { id } },
  });
  if (existingSku) {
    return NextResponse.json(
      { error: "An item with this SKU already exists" },
      { status: 409 }
    );
  }

  const item = await prisma.item.update({
    where: { id },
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
  return NextResponse.json(item);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.item.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
