"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { label: "Dashboard", href: "/admin" },
  { label: "Danh mục", href: "/admin/categories" },
  { label: "Sản phẩm", href: "/admin/products" },
  { label: "Đơn hàng", href: "/admin/orders" },
  { label: "Người dùng", href: "/admin/users" },
  { label: "Doanh thu", href: "/admin/revenue" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-6">VVF Admin</h2>

      <nav className="space-y-1">
        {menu.map((item) => {
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`block px-4 py-2 rounded-lg font-medium transition
                ${
                  active
                    ? "bg-orange-400 text-gray-900"
                    : "hover:bg-orange-400 hover:text-gray-900"
                }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
