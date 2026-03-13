"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="text-xl font-bold text-green-700">
          VVF Shop
        </Link>

        {/* MENU */}
        <nav className="flex gap-6 text-sm font-medium">
          <Link href="/">Trang chủ</Link>
          <Link href="/products">Sản phẩm</Link>
          <Link href="/cart">Giỏ hàng</Link>
          <Link href="/orders">Đơn hàng</Link>
        </nav>

        {/* USER */}
        <div className="text-sm">
          <Link href="/profile">Tài khoản</Link>
        </div>
      </div>
    </header>
  );
}
