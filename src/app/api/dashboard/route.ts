import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const [totalItems, totalCategories, items] = await Promise.all([
    prisma.item.count(),
    prisma.category.count(),
    prisma.item.findMany({
      include: { category: true },
    }),
  ]);

  const totalValue = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const lowStockItems = items.filter((item) => item.quantity <= item.minStock);

  const categoryBreakdown = await prisma.category.findMany({
    include: {
      _count: { select: { items: true } },
      items: { select: { quantity: true, price: true } },
    },
  });

  const categories = categoryBreakdown.map((cat) => ({
    id: cat.id,
    name: cat.name,
    itemCount: cat._count.items,
    totalValue: cat.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  }));

  return NextResponse.json({
    totalItems,
    totalCategories,
    totalValue,
    lowStockCount: lowStockItems.length,
    lowStockItems: lowStockItems.slice(0, 5),
    categories,
    recentItems: items.slice(0, 5),
  });
}
