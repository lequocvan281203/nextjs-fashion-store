"use client";

import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation"; // Thêm useRouter để điều hướng tìm kiếm
import {
  ShoppingCart,
  Search,
  Menu,
  LogOut,
  UserCircle,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { CartProvider, useCart } from "@/app/context/CartContext";

interface Category {
  id: number;
  name: string;
  slug: string;
  children?: Category[];
}

function Navbar() {
  const router = useRouter(); // Khởi tạo router
  const [user, setUser] = useState<{ email: string } | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showCategories, setShowCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState(""); // Trạng thái cho ô tìm kiếm

  const { items } = useCart();
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  // Hàm xử lý tìm kiếm khi nhấn Enter
  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      // Chuyển hướng sang trang search với tham số query
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery(""); // Xóa nội dung ô nhập sau khi tìm
    }
  };

  const getCookie = (name: string) => {
    if (typeof document === "undefined") return null;
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
    return null;
  };

  const checkAuth = useCallback(() => {
    const email = getCookie("user_email");
    if (email) {
      setUser({ email: decodeURIComponent(email) });
    } else {
      setUser(null);
    }
  }, []);

  useEffect(() => {
    checkAuth();
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error("Lỗi fetch categories:", err));

    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    const interval = setInterval(checkAuth, 1000);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, [checkAuth]);

  const handleLogout = () => {
    ["user_role", "user_id", "user_email"].forEach((c) => {
      document.cookie = `${c}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;`;
    });
    window.location.href = "/login";
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-neutral-950/90 backdrop-blur-md border-neutral-800 py-3"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-8 text-white">
        {/* LOGO */}
        <Link
          href="/"
          className="text-2xl font-black tracking-tighter shrink-0"
        >
          VVF<span className="text-blue-500">.</span>
        </Link>

        {/* MENU CHÍNH */}
        <nav className="hidden lg:flex items-center gap-8 font-bold text-[11px] uppercase tracking-widest">
          <Link href="/" className="hover:text-blue-500 transition-colors">
            Trang chủ
          </Link>

          <div
            className="relative group py-2"
            onMouseEnter={() => setShowCategories(true)}
            onMouseLeave={() => setShowCategories(false)}
          >
            <button className="flex items-center gap-1 hover:text-blue-500 transition-colors uppercase">
              Danh mục{" "}
              <ChevronDown
                size={14}
                className={`transition-transform duration-300 ${
                  showCategories ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`absolute top-full left-0 w-64 bg-neutral-900 border border-white/5 rounded-2xl p-2 shadow-2xl transition-all duration-300 ${
                showCategories
                  ? "opacity-100 visible translate-y-0"
                  : "opacity-0 invisible -translate-y-2"
              }`}
            >
              <div className="flex flex-col gap-1">
                {categories.length > 0 ? (
                  categories.map((cat) => (
                    <div key={cat.id} className="relative group/sub">
                      <Link
                        href={`/category/${cat.slug}`}
                        className="px-4 py-3 rounded-xl hover:bg-white/5 hover:text-blue-500 transition-all flex items-center justify-between"
                      >
                        <span className="text-[10px] uppercase font-bold tracking-tighter">
                          {cat.name}
                        </span>
                        {cat.children && cat.children.length > 0 && (
                          <ChevronRight
                            size={12}
                            className="text-neutral-600"
                          />
                        )}
                      </Link>

                      {cat.children && cat.children.length > 0 && (
                        <div className="absolute left-full top-0 ml-1 w-64 bg-neutral-900 border border-white/5 rounded-2xl p-2 shadow-2xl opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible translate-x-2 group-hover/sub:translate-x-0 transition-all duration-300">
                          <div className="flex flex-col gap-1">
                            {cat.children.map((sub) => (
                              <Link
                                key={sub.id}
                                href={`/category/${sub.slug}`}
                                className="px-4 py-3 rounded-xl hover:bg-white/5 hover:text-blue-500 transition-all text-[10px] font-medium"
                              >
                                {sub.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-[10px] text-neutral-600 px-4 py-2 italic font-medium">
                    Đang tải danh mục...
                  </p>
                )}
              </div>
            </div>
          </div>

          <Link
            href="/product"
            className="hover:text-blue-500 transition-colors"
          >
            Tất cả sản phẩm
          </Link>
        </nav>

        {/* TÌM KIẾM CẬP NHẬT LOGIC */}
        <div className="hidden md:flex flex-1 max-w-xs relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
          <input
            type="text"
            placeholder="Tìm kiếm sản phẩm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch} // Lắng nghe phím Enter
            className="w-full bg-neutral-900/50 border border-neutral-800 rounded-full pl-10 pr-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500 transition-all"
          />
        </div>

        {/* ACTIONS */}
        <div className="flex items-center gap-5 shrink-0">
          <Link
            href="/cart"
            className="relative p-2 hover:bg-neutral-900 rounded-full transition group"
          >
            <ShoppingCart className="w-5 h-5 text-neutral-300 group-hover:text-white" />
            {totalItems > 0 && (
              <span className="absolute top-0 right-0 bg-blue-600 text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full border-2 border-neutral-950">
                {totalItems}
              </span>
            )}
          </Link>

          {user ? (
            <div className="flex items-center gap-4 pl-4 border-l border-white/10">
              <div className="hidden xl:flex flex-col items-end leading-tight">
                <span className="text-[9px] text-neutral-500 font-black uppercase tracking-widest">
                  Tài khoản
                </span>
                <span className="text-xs font-bold text-white max-w-[100px] truncate">
                  {user.email.split("@")[0]}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/account"
                  className="p-2 bg-blue-500/10 text-blue-500 rounded-full border border-blue-500/20 hover:bg-blue-500/20 transition"
                >
                  <UserCircle className="w-6 h-6" />
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-neutral-500 hover:text-red-500 transition"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="bg-white text-black text-[10px] font-black px-6 py-2.5 rounded-full hover:bg-neutral-200 transition-all uppercase tracking-tighter"
            >
              ĐĂNG NHẬP
            </Link>
          )}
          <button className="lg:hidden p-2 text-white">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">
        <Navbar />
        <main className="pt-24 min-h-screen">
          <div className="max-w-7xl mx-auto px-6 pb-20">{children}</div>
        </main>
      </div>
    </CartProvider>
  );
}
