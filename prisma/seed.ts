import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const electronics = await prisma.category.create({
    data: {
      name: "Electronics",
      description: "Electronic devices and components",
    },
  });

  const furniture = await prisma.category.create({
    data: {
      name: "Furniture",
      description: "Office and home furniture",
    },
  });

  const supplies = await prisma.category.create({
    data: {
      name: "Office Supplies",
      description: "General office supplies and stationery",
    },
  });

  await prisma.item.createMany({
    data: [
      {
        name: "Laptop",
        description: "15-inch business laptop",
        sku: "ELEC-001",
        quantity: 25,
        price: 999.99,
        minStock: 5,
        categoryId: electronics.id,
      },
      {
        name: "Wireless Mouse",
        description: "Ergonomic wireless mouse",
        sku: "ELEC-002",
        quantity: 150,
        price: 29.99,
        minStock: 20,
        categoryId: electronics.id,
      },
      {
        name: "USB-C Hub",
        description: "7-in-1 USB-C docking station",
        sku: "ELEC-003",
        quantity: 3,
        price: 49.99,
        minStock: 10,
        categoryId: electronics.id,
      },
      {
        name: "Monitor",
        description: '27" 4K IPS display',
        sku: "ELEC-004",
        quantity: 12,
        price: 449.99,
        minStock: 5,
        categoryId: electronics.id,
      },
      {
        name: "Standing Desk",
        description: "Electric height-adjustable desk",
        sku: "FURN-001",
        quantity: 8,
        price: 599.99,
        minStock: 3,
        categoryId: furniture.id,
      },
      {
        name: "Office Chair",
        description: "Ergonomic mesh office chair",
        sku: "FURN-002",
        quantity: 2,
        price: 349.99,
        minStock: 5,
        categoryId: furniture.id,
      },
      {
        name: "Bookshelf",
        description: "5-tier wooden bookshelf",
        sku: "FURN-003",
        quantity: 15,
        price: 129.99,
        minStock: 4,
        categoryId: furniture.id,
      },
      {
        name: "Printer Paper",
        description: "A4 white printer paper, 500 sheets",
        sku: "SUPP-001",
        quantity: 200,
        price: 8.99,
        minStock: 50,
        categoryId: supplies.id,
      },
      {
        name: "Ballpoint Pens",
        description: "Pack of 12 blue ballpoint pens",
        sku: "SUPP-002",
        quantity: 0,
        price: 5.99,
        minStock: 30,
        categoryId: supplies.id,
      },
      {
        name: "Sticky Notes",
        description: "3x3 inch yellow sticky notes, 12 pads",
        sku: "SUPP-003",
        quantity: 85,
        price: 12.99,
        minStock: 20,
        categoryId: supplies.id,
      },
    ],
  });

  console.log("Seed data created successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
