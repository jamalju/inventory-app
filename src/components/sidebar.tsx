"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  AlertTriangle,
  Menu,
  X,
} from "lucide-react";
import { useState, Suspense } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/items", label: "Items", icon: Package },
  { href: "/categories", label: "Categories", icon: Tags },
  { href: "/items?lowStock=true", label: "Low Stock", icon: AlertTriangle },
];

function SidebarNav({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isLowStock = searchParams.get("lowStock") === "true";

  return (
    <nav className="mt-4 space-y-1 px-3">
      {navItems.map((item) => {
        let isActive = false;
        if (item.href === "/") {
          isActive = pathname === "/";
        } else if (item.href.includes("lowStock")) {
          isActive = pathname === "/items" && isLowStock;
        } else {
          isActive = pathname.startsWith(item.href) && !isLowStock;
        }

        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              isActive
                ? "bg-blue-50 text-blue-700"
                : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
            }`}
          >
            <item.icon size={20} />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="fixed top-4 left-4 z-50 rounded-lg bg-white p-2 shadow-md lg:hidden"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-white shadow-lg transition-transform lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center gap-2 border-b px-6">
          <Package className="h-7 w-7 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-900">Inventory</h1>
        </div>

        <Suspense fallback={<div className="p-4">Loading...</div>}>
          <SidebarNav onNavigate={() => setOpen(false)} />
        </Suspense>
      </aside>
    </>
  );
}
