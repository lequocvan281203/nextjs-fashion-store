"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Layers,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  LogOut,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // HÀM ĐĂNG XUẤT MỚI
  const handleLogout = async () => {
    try {
      // 1. Gọi API để Server xóa Cookie
      await fetch("/api/auth/logout", { method: "POST" });

      // 2. Xóa thêm ở LocalStorage cho chắc chắn
      localStorage.clear();

      // 3. Dùng window.location.href để ép trình duyệt load lại từ đầu
      // Điều này giúp vượt qua mọi sự ngăn chặn của Middleware hiện tại
      window.location.href = "/login";
    } catch (error) {
      console.error("Lỗi đăng xuất:", error);
      // Failsafe: Nếu API lỗi vẫn ép chuyển trang
      window.location.href = "/login";
    }
  };

  return (
    <div className="admin-theme min-h-screen flex text-slate-900 bg-slate-50 font-sans">
      {/* SIDEBAR */}
      <aside className="w-64 bg-[#1a4d32] text-white fixed h-full flex flex-col shadow-xl z-30">
        <div className="p-6">
          <h1 className="text-2xl font-bold tracking-tight text-white italic">
            VVF Admin
          </h1>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <AdminNavLink
            href="/admin"
            icon={<LayoutDashboard size={20} />}
            label="Dashboard"
          />
          <AdminNavLink
            href="/admin/categories"
            icon={<Layers size={20} />}
            label="Danh mục"
          />
          <AdminNavLink
            href="/admin/products"
            icon={<Package size={20} />}
            label="Sản phẩm"
          />
          <AdminNavLink
            href="/admin/orders"
            icon={<ShoppingCart size={20} />}
            label="Đơn hàng"
          />
          <AdminNavLink
            href="/admin/users"
            icon={<Users size={20} />}
            label="Người dùng"
          />
          <AdminNavLink
            href="/admin/revenue"
            icon={<BarChart3 size={20} />}
            label="Doanh thu"
          />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-300 hover:bg-red-500 hover:text-white rounded-xl transition-all duration-200 group"
          >
            <LogOut
              size={20}
              className="group-hover:translate-x-1 transition-transform"
            />
            <span className="font-semibold">Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <div className="flex-1 ml-64 flex flex-col">
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20">
          <div>
            <span className="text-slate-400 font-medium text-sm italic">
              Quản trị hệ thống
            </span>
          </div>

          <div className="flex items-center gap-4 text-slate-900">
            <div className="text-right border-r pr-4 border-slate-200">
              <p className="text-sm font-bold">Admin Quản Lý</p>
              <p className="text-[11px] text-green-600 font-bold uppercase tracking-wider">
                Trực tuyến
              </p>
            </div>
            <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-white font-bold shadow-md">
              AD
            </div>
          </div>
        </header>

        <main className="p-8">{children}</main>
      </div>
    </div>
  );
}

function AdminNavLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 transition-all text-white/70 hover:text-white font-medium"
    >
      {icon}
      {label}
    </Link>
  );
}
