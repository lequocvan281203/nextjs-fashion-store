"use client";

import { useCart } from "@/app/context/CartContext";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  ArrowLeft,
  CreditCard,
  Truck,
} from "lucide-react";

export default function CartPage() {
  const { items, addToCart } = useCart();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // Cấu hình phí vận chuyển
  const FREE_SHIPPING_THRESHOLD = 1000000;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 30000;
  const total = subtotal + shippingFee;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center animate-in fade-in zoom-in duration-500">
        <div className="mb-8 flex justify-center">
          <div className="p-12 bg-neutral-900 rounded-full border border-white/5 relative">
            <ShoppingBag size={80} className="text-neutral-700" />
            <div className="absolute top-0 right-0 bg-blue-600 w-6 h-6 rounded-full animate-ping" />
          </div>
        </div>
        <h1 className="text-4xl font-black italic uppercase mb-4 tracking-tighter text-white">
          Giỏ hàng trống
        </h1>
        <p className="text-neutral-500 mb-10 max-w-sm mx-auto leading-relaxed font-medium">
          Có vẻ như bạn chưa chọn được món đồ nào ưng ý. Hãy khám phá bộ sưu tập
          mới nhất của VVF ngay hôm nay.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-3 bg-white text-black px-12 py-5 rounded-full font-black uppercase tracking-tighter hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-2xl"
        >
          <ArrowLeft size={18} /> Quay lại cửa hàng
        </Link>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-700">
      <div className="mb-12">
        <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white flex items-center gap-4">
          Giỏ hàng
          <span className="text-blue-500 text-sm font-bold not-italic tracking-[0.3em] bg-blue-500/10 px-4 py-1 rounded-full border border-blue-500/20">
            {items.length} SẢN PHẨM
          </span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
        {/* DANH SÁCH SẢN PHẨM */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => {
            // Đảm bảo URL ảnh luôn có dấu / ở đầu nếu là ảnh nội bộ
            const imageUrl = item.image
              ? item.image.startsWith("http") || item.image.startsWith("/")
                ? item.image
                : `/${item.image}`
              : "/placeholder.png";

            return (
              <div
                key={item.variantId}
                className="group relative bg-neutral-900/40 border border-white/5 p-5 rounded-[2rem] flex flex-col sm:flex-row items-center gap-6 transition-all hover:bg-neutral-900/80 hover:border-white/20"
              >
                {/* Ảnh sản phẩm */}
                <div className="relative w-32 h-40 bg-black rounded-2xl overflow-hidden flex-shrink-0 border border-white/5">
                  <Image
                    src={imageUrl}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                {/* Thông tin sản phẩm */}
                <div className="flex-1 space-y-2 text-center sm:text-left">
                  <h2 className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-blue-500 transition-colors">
                    {item.name}
                  </h2>
                  <div className="flex flex-wrap justify-center sm:justify-start gap-3 text-[10px] font-black uppercase tracking-widest text-neutral-400">
                    <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/5">
                      SIZE: {item.size}
                    </span>
                    <span className="px-3 py-1 bg-white/5 rounded-lg border border-white/5">
                      MÀU: {item.color}
                    </span>
                  </div>
                  <p className="text-xl font-black text-white pt-2">
                    {item.price.toLocaleString()} ₫
                  </p>
                </div>

                {/* Bộ điều khiển số lượng */}
                <div className="flex items-center gap-5 bg-black/50 p-2 rounded-2xl border border-white/5">
                  <button
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white hover:text-black transition-all disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-neutral-500"
                    onClick={() => addToCart({ ...item, quantity: -1 })}
                    disabled={item.quantity <= 1}
                  >
                    <Minus size={16} />
                  </button>
                  <span className="text-lg font-black min-w-[30px] text-center text-white">
                    {item.quantity}
                  </span>
                  <button
                    className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-white hover:text-black transition-all"
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {/* Nút xóa nhanh */}
                <button
                  onClick={() =>
                    addToCart({ ...item, quantity: -item.quantity })
                  }
                  className="p-4 text-neutral-600 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"
                  title="Xóa sản phẩm"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            );
          })}
        </div>

        {/* TỔNG KẾT ĐƠN HÀNG */}
        <aside className="lg:col-span-1 sticky top-32">
          <div className="bg-neutral-900 border border-white/10 p-8 rounded-[2.5rem] space-y-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-[80px] rounded-full" />

            <h2 className="text-2xl font-black italic uppercase tracking-tight pb-4 border-b border-white/5 text-white">
              Tóm tắt đơn hàng
            </h2>

            {/* Thông tin Freeship */}
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
              <div className="flex items-center gap-3 text-sm font-bold text-neutral-300">
                <Truck size={18} className="text-blue-500" />
                {shippingFee === 0
                  ? "BẠN ĐƯỢC MIỄN PHÍ SHIP!"
                  : "CHƯA ĐỦ ĐIỀU KIỆN FREESHIP"}
              </div>
              <div className="w-full bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-1000"
                  style={{
                    width: `${Math.min(
                      (subtotal / FREE_SHIPPING_THRESHOLD) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
              {shippingFee > 0 && (
                <p className="text-[10px] text-neutral-500 uppercase tracking-tighter font-bold">
                  Mua thêm{" "}
                  <span className="text-white">
                    {(FREE_SHIPPING_THRESHOLD - subtotal).toLocaleString()} ₫
                  </span>{" "}
                  để được Freeship
                </p>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex justify-between text-neutral-400">
                <span className="text-xs font-bold uppercase tracking-widest">
                  Tạm tính
                </span>
                <span className="font-bold text-white">
                  {subtotal.toLocaleString()} ₫
                </span>
              </div>
              <div className="flex justify-between text-neutral-400">
                <span className="text-xs font-bold uppercase tracking-widest">
                  Phí vận chuyển
                </span>
                <span
                  className={`font-bold ${
                    shippingFee === 0 ? "text-green-500" : "text-white"
                  }`}
                >
                  {shippingFee === 0
                    ? "MIỄN PHÍ"
                    : `${shippingFee.toLocaleString()} ₫`}
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex justify-between items-end">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 mb-1">
                  Tổng thanh toán
                </p>
                <p className="text-4xl font-black tracking-tighter text-white">
                  {total.toLocaleString()}
                  <span className="text-sm font-normal text-neutral-500 tracking-normal ml-2">
                    ₫
                  </span>
                </p>
              </div>
            </div>

            <Link
              href="/checkout"
              className="group flex items-center justify-center gap-3 w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-tighter hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-xl"
            >
              <CreditCard size={20} className="group-hover:animate-bounce" />
              Thanh toán ngay
            </Link>

            <div className="pt-4 border-t border-white/5">
              <p className="text-neutral-600 text-[9px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2">
                <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                Bảo mật SSL
                <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                Kiểm tra hàng khi nhận
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
