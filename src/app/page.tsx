"use client";

import { useEffect, useState } from "react";
import {
  Package,
  Tags,
  DollarSign,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

interface DashboardData {
  totalItems: number;
  totalCategories: number;
  totalValue: number;
  lowStockCount: number;
  lowStockItems: {
    id: string;
    name: string;
    sku: string;
    quantity: number;
    minStock: number;
    category: { name: string };
  }[];
  categories: {
    id: string;
    name: string;
    itemCount: number;
    totalValue: number;
  }[];
  recentItems: {
    id: string;
    name: string;
    sku: string;
    quantity: number;
    price: number;
    category: { name: string };
  }[];
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!data) return null;

  const stats = [
    {
      label: "Total Items",
      value: data.totalItems,
      icon: Package,
      color: "bg-blue-500",
    },
    {
      label: "Categories",
      value: data.totalCategories,
      icon: Tags,
      color: "bg-green-500",
    },
    {
      label: "Total Value",
      value: `$${data.totalValue.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: "bg-purple-500",
    },
    {
      label: "Low Stock",
      value: data.lowStockCount,
      icon: AlertTriangle,
      color: "bg-red-500",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500">Overview of your inventory</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm"
          >
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-lg ${stat.color} text-white`}
            >
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Low Stock Alerts */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Low Stock Alerts
            </h2>
            <Link
              href="/items?lowStock=true"
              className="text-sm text-blue-600 hover:underline"
            >
              View all
            </Link>
          </div>
          {data.lowStockItems.length === 0 ? (
            <p className="py-4 text-center text-sm text-gray-400">
              All items are well stocked
            </p>
          ) : (
            <div className="space-y-3">
              {data.lowStockItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-lg border border-red-100 bg-red-50 p-3"
                >
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      {item.sku} &middot; {item.category.name}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-red-600">
                      {item.quantity} left
                    </p>
                    <p className="text-xs text-gray-500">
                      Min: {item.minStock}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Category Breakdown */}
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Categories
            </h2>
            <Link
              href="/categories"
              className="text-sm text-blue-600 hover:underline"
            >
              Manage
            </Link>
          </div>
          {data.categories.length === 0 ? (
            <p className="py-4 text-center text-sm text-gray-400">
              No categories yet
            </p>
          ) : (
            <div className="space-y-3">
              {data.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="flex items-center justify-between rounded-lg bg-gray-50 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                      <Tags size={18} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{cat.name}</p>
                      <p className="text-xs text-gray-500">
                        {cat.itemCount} item{cat.itemCount !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-gray-700">
                    <TrendingUp size={14} />$
                    {cat.totalValue.toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Items */}
      <div className="rounded-xl bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Recent Items</h2>
          <Link
            href="/items"
            className="text-sm text-blue-600 hover:underline"
          >
            View all
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="pb-2 font-medium">Name</th>
                <th className="pb-2 font-medium">SKU</th>
                <th className="pb-2 font-medium">Category</th>
                <th className="pb-2 text-right font-medium">Qty</th>
                <th className="pb-2 text-right font-medium">Price</th>
              </tr>
            </thead>
            <tbody>
              {data.recentItems.map((item) => (
                <tr key={item.id} className="border-b last:border-0">
                  <td className="py-2.5 font-medium text-gray-900">
                    {item.name}
                  </td>
                  <td className="py-2.5 text-gray-500">{item.sku}</td>
                  <td className="py-2.5 text-gray-500">
                    {item.category.name}
                  </td>
                  <td className="py-2.5 text-right text-gray-900">
                    {item.quantity}
                  </td>
                  <td className="py-2.5 text-right text-gray-900">
                    ${item.price.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
