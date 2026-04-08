# Inventory App

A full-stack inventory management application built with Next.js, Prisma, and SQLite.

## Features

- **Dashboard** — Overview with total items, categories, inventory value, and low-stock alerts
- **Items Management** — Full CRUD with search, category filtering, and inline editing
- **Categories Management** — Create, edit, and delete categories with item counts
- **Low Stock Alerts** — Automatic warnings when items fall below minimum stock levels
- **Responsive UI** — Mobile-friendly sidebar navigation and layouts

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Database**: SQLite via Prisma ORM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Setup

```bash
# Install dependencies
npm install

# Set up the database
echo 'DATABASE_URL="file:./dev.db"' > .env
npx prisma migrate dev

# Seed sample data
npx tsx prisma/seed.ts

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── categories/    # Category CRUD endpoints
│   │   ├── dashboard/     # Dashboard stats endpoint
│   │   └── items/         # Item CRUD endpoints
│   ├── categories/        # Categories page
│   ├── items/             # Items page
│   ├── layout.tsx         # Root layout with sidebar
│   └── page.tsx           # Dashboard page
├── components/
│   └── sidebar.tsx        # Navigation sidebar
└── lib/
    └── prisma.ts          # Prisma client singleton
prisma/
├── schema.prisma          # Database schema
├── seed.ts                # Seed data script
└── migrations/            # Database migrations
```
