"use client";

import Link from "next/image";
import NextLink from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ShoppingBag,
  Eye,
  ShoppingCart,
  Loader2,
} from "lucide-react";
import { useCart } from "@/app/context/CartContext";

// Định nghĩa kiểu dữ liệu cho sản phẩm (khớp với Database của bạn)
type Product = {
  id: number;
  name: string;
  slug: string;
  basePrice: number;
  images: { url: string }[];
  variants: {
    id: number;
    size: string;
    color: string;
    stock: number;
  }[];
};

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();

  // Lấy dữ liệu sản phẩm từ API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (res.ok) {
          const data = await res.json();
          setProducts(data);
        }
      } catch (error) {
        console.error("Lỗi lấy sản phẩm:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Hàm xử lý Mua nhanh (Thêm variant đầu tiên vào giỏ)
  const handleQuickAdd = (p: Product) => {
    if (!p.variants || p.variants.length === 0) return;

    const firstVariant = p.variants[0];
    addToCart({
      variantId: firstVariant.id,
      name: p.name,
      size: firstVariant.size,
      color: firstVariant.color,
      price: p.basePrice,
      quantity: 1,
      // 🔥 Lấy URL ảnh đầu tiên từ mảng images
      image: p.images && p.images.length > 0 ? p.images[0].url : "",
    });
    alert(`Đã thêm ${p.name} vào giỏ hàng!`);
  };

  if (isLoading) {
    return (
      <div className="h-screen flex items-center justify-center bg-neutral-950">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-24 text-white pb-20">
      {/* HERO SECTION */}
      <aside className="relative h-[60vh] flex items-center overflow-hidden rounded-3xl bg-neutral-900 mx-4 mt-4 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10" />
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2000"
            alt="Hero Banner"
            fill
            className="object-cover opacity-70"
            priority
          />
        </div>
        <div className="relative z-20 px-12 max-w-2xl">
          <h1 className="text-7xl font-black mb-4 tracking-tighter uppercase italic leading-none">
            VVF <span className="text-blue-500">MODERN</span>
          </h1>
          <p className="text-neutral-400 mb-8 text-lg tracking-[0.2em] uppercase font-light">
            Nâng tầm phong cách tối giản
          </p>
          <NextLink
            href="#products"
            className="bg-white text-black px-10 py-4 rounded-full font-black hover:bg-blue-500 hover:text-white transition-all active:scale-95 shadow-xl inline-block uppercase text-xs"
          >
            Khám phá ngay
          </NextLink>
        </div>
      </aside>

      {/* PRODUCTS SECTION */}
      <section id="products" className="px-4 scroll-mt-24">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-black tracking-tighter uppercase italic">
              New{" "}
              <span className="text-blue-500 italic font-light">Arrivals</span>
            </h2>
            <div className="h-1 w-20 bg-blue-600 mt-2"></div>
          </div>
          <NextLink
            href="/product"
            className="group flex items-center gap-2 text-neutral-500 hover:text-white transition-all text-xs uppercase tracking-widest font-black"
          >
            Xem tất cả{" "}
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform"
            />
          </NextLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.length > 0 ? (
            products.map((p) => (
              <div key={p.id} className="group relative flex flex-col">
                {/* Image Container */}
                <div className="relative aspect-[3/4] bg-neutral-900 rounded-[2rem] overflow-hidden mb-6 border border-white/5 shadow-xl transition-all duration-500 group-hover:shadow-blue-500/10">
                  {p.images && p.images.length > 0 ? (
                    <Image
                      src={p.images[0].url}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 25vw"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-neutral-700 font-black italic">
                      NO IMAGE
                    </div>
                  )}

                  {/* Quick Action Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <NextLink
                      href={`/product/${p.slug}`}
                      className="p-4 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-90"
                      title="Xem chi tiết"
                    >
                      <Eye size={22} />
                    </NextLink>
                    {/* <button
                      onClick={() => handleQuickAdd(p)}
                      className="p-4 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-90"
                      title="Mua nhanh"
                    >
                      <ShoppingCart size={22} />
                    </button> */}
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-2 px-1">
                  <NextLink href={`/product/${p.slug}`}>
                    <h3 className="text-neutral-400 group-hover:text-white transition-colors font-bold truncate uppercase tracking-tight text-sm">
                      {p.name}
                    </h3>
                  </NextLink>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-black tracking-tighter text-white">
                      {p.basePrice.toLocaleString()}{" "}
                      <span className="text-xs font-normal text-neutral-500">
                        VNĐ
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-32 text-center border border-dashed border-neutral-800 rounded-3xl bg-neutral-900/20">
              <ShoppingBag
                className="mx-auto text-neutral-800 mb-4 opacity-20"
                size={64}
              />
              <p className="text-neutral-500 font-medium italic">
                Hiện chưa có sản phẩm nào.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
