"use client";

import { useCart } from "@/app/context/CartContext";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  ShieldCheck,
  MapPin,
  Phone,
  User,
  CreditCard,
  ChevronLeft,
  Loader2,
  Lock,
} from "lucide-react";
import Link from "next/link";

export default function CheckoutPage() {
  // Lấy thêm hàm clearCart từ Context
  const { items, clearCart } = useCart();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [receiverName, setReceiverName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950">
        <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h1 className="text-3xl font-black italic uppercase mb-4 text-white">
          Giỏ hàng đang trống
        </h1>
        <Link href="/" className="text-blue-500 hover:underline">
          Quay lại mua sắm
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = subtotal > 1000000 ? 0 : 30000;
  const total = subtotal + shipping;

  const handleSubmit = async () => {
    if (!receiverName || !phone || !address) {
      alert("Vui lòng nhập đầy đủ thông tin giao hàng");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/user/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiverName,
          phone,
          address,
          items,
          total,
        }),
      });

      if (res.ok) {
        // 🔥 GỌI HÀM clearCart() ĐỂ XÓA GIỎ HÀNG TRONG CONTEXT VÀ LOCALSTORAGE
        clearCart();

        alert("🎉 Đặt hàng thành công! VVF sẽ sớm liên hệ với bạn.");
        router.push("/account");
        router.refresh();
      } else {
        const errorData = await res.json();
        alert(errorData.message || "Đặt hàng thất bại, vui lòng thử lại.");
      }
    } catch (error) {
      alert("Lỗi kết nối server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-neutral-500 hover:text-white mb-10 transition group"
      >
        <ChevronLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="text-xs font-bold uppercase tracking-widest">
          Quay lại giỏ hàng
        </span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-10">
          <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2 text-white">
              Thanh toán<span className="text-blue-500">.</span>
            </h1>
            <p className="text-neutral-500 text-sm italic">
              Vui lòng kiểm tra kỹ thông tin nhận hàng của bạn.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white border-b border-white/5 pb-4">
              <MapPin size={20} className="text-blue-500" />
              <h2 className="font-bold uppercase text-sm tracking-widest">
                Thông tin giao hàng
              </h2>
            </div>

            <div className="space-y-4">
              <div className="relative group">
                <User
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-blue-500 transition-colors"
                  size={18}
                />
                <input
                  placeholder="Họ và tên người nhận"
                  value={receiverName}
                  onChange={(e) => setReceiverName(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>

              <div className="relative group">
                <Phone
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 group-focus-within:text-blue-500 transition-colors"
                  size={18}
                />
                <input
                  placeholder="Số điện thoại liên lạc"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-neutral-900 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all"
                />
              </div>

              <div className="relative group">
                <MapPin
                  className="absolute left-4 top-4 text-neutral-500 group-focus-within:text-blue-500 transition-colors"
                  size={18}
                />
                <textarea
                  placeholder="Địa chỉ giao hàng chi tiết (Số nhà, đường, phường/xã...)"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  rows={4}
                  className="w-full bg-neutral-900 border border-white/5 rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-3 text-white border-b border-white/5 pb-4">
              <CreditCard size={20} className="text-blue-500" />
              <h2 className="font-bold uppercase text-sm tracking-widest text-white">
                Phương thức thanh toán
              </h2>
            </div>
            <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-blue-500 border-4 border-neutral-950"></div>
                <span className="text-sm font-medium text-white">
                  Thanh toán khi nhận hàng (COD)
                </span>
              </div>
              <ShieldCheck size={20} className="text-blue-500" />
            </div>
          </div>
        </div>

        <div className="lg:pl-10">
          <div className="bg-neutral-900 border border-white/5 rounded-[40px] p-8 sticky top-32">
            <h2 className="text-xl font-black italic uppercase tracking-tighter mb-8 pb-4 border-b border-white/5 text-white">
              Đơn hàng của bạn
            </h2>

            <div className="max-h-[300px] overflow-y-auto pr-2 mb-8 space-y-4 custom-scrollbar">
              {items.map((item) => (
                <div key={item.variantId} className="flex gap-4 items-center">
                  <div className="relative w-16 h-20 bg-black rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                    <Image
                      // 🔥 Sửa logic hiển thị ảnh: Đảm bảo có dấu gạch chéo nếu là ảnh local
                      src={
                        item.image
                          ? item.image.startsWith("http") ||
                            item.image.startsWith("/")
                            ? item.image
                            : `/${item.image}`
                          : "/placeholder.png"
                      }
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-bold text-white truncate uppercase tracking-tighter">
                      {item.name}
                    </h4>
                    <p className="text-[10px] text-neutral-500 uppercase font-bold">
                      Size: {item.size} — Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-black text-white">
                    {(item.price * item.quantity).toLocaleString()} ₫
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-6 border-t border-white/5">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500 uppercase tracking-widest font-bold text-[10px]">
                  Tạm tính
                </span>
                <span className="font-bold text-white">
                  {subtotal.toLocaleString()} ₫
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-500 uppercase tracking-widest font-bold text-[10px]">
                  Phí vận chuyển
                </span>
                <span className="font-bold text-white">
                  {shipping === 0 ? "FREE" : `${shipping.toLocaleString()} ₫`}
                </span>
              </div>
              <div className="flex justify-between pt-4">
                <span className="text-sm font-black italic uppercase text-white">
                  Tổng cộng
                </span>
                <span className="text-3xl font-black text-blue-500 tracking-tighter">
                  {total.toLocaleString()} ₫
                </span>
              </div>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full mt-10 bg-white text-black py-5 rounded-[20px] font-black uppercase tracking-tighter hover:bg-blue-600 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <Lock size={18} />
              )}
              {loading ? "ĐANG XỬ LÝ..." : "XÁC NHẬN ĐẶT HÀNG"}
            </button>

            <p className="text-[10px] text-center text-neutral-600 mt-6 font-bold uppercase tracking-widest">
              Thông tin của bạn được bảo mật tuyệt đối
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
