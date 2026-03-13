import { headers } from "next/headers";
import {
  ChevronLeft,
  MapPin,
  Package,
  CreditCard,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type Props = {
  params: Promise<{ id: string }>; // Fix chuẩn Next.js 15: params là Promise
};

async function getOrder(id: number) {
  const headersList = await headers();
  const cookie = headersList.get("cookie");
  const host = headersList.get("host");

  if (!host) return null;

  const res = await fetch(`http://${host}/api/user/orders/${id}`, {
    cache: "no-store",
    headers: {
      cookie: cookie ?? "",
    },
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function UserOrderDetail({ params }: Props) {
  const { id } = await params;
  const order = await getOrder(Number(id));

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-40">
        <p className="text-neutral-500 mb-4">Không tìm thấy đơn hàng</p>
        <Link
          href="/account"
          className="bg-white text-black px-6 py-2 rounded-full font-bold"
        >
          Quay lại
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      {/* Nút quay lại */}
      <Link
        href="/account"
        className="inline-flex items-center gap-2 text-neutral-500 hover:text-white mb-8 transition group"
      >
        <ChevronLeft
          size={16}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="text-sm font-bold uppercase tracking-widest">
          Lịch sử đơn hàng
        </span>
      </Link>

      <div className="bg-neutral-900 border border-white/5 rounded-[40px] overflow-hidden">
        {/* Header Hóa đơn */}
        <div className="p-8 md:p-12 border-b border-white/5 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black italic uppercase tracking-tighter mb-2">
              Đơn hàng #{order.id}
            </h1>
            <p className="text-neutral-500 text-sm">
              Cảm ơn bạn đã mua sắm tại VVF Store.
            </p>
          </div>
          <div className="flex flex-col md:items-end gap-2">
            <span className="px-4 py-1.5 bg-blue-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest">
              {order.status}
            </span>
            <p className="text-xs text-neutral-500 italic">
              Đặt ngày: {new Date().toLocaleDateString("vi-VN")}
            </p>
          </div>
        </div>

        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Thông tin giao hàng */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white">
              <MapPin size={20} className="text-blue-500" />
              <h3 className="font-bold uppercase text-sm tracking-widest">
                Địa chỉ nhận hàng
              </h3>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
              <p className="text-white font-medium mb-1">Khách hàng VVF</p>
              <p className="text-neutral-400 text-sm leading-relaxed">
                {order.address}
              </p>
            </div>
          </div>

          {/* Phương thức thanh toán */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-white">
              <CreditCard size={20} className="text-blue-500" />
              <h3 className="font-bold uppercase text-sm tracking-widest">
                Thanh toán
              </h3>
            </div>
            <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
              <p className="text-white font-medium">
                Thanh toán khi nhận hàng (COD)
              </p>
              <p className="text-neutral-500 text-xs mt-2 italic">
                Phí vận chuyển được tính theo khu vực
              </p>
            </div>
          </div>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="p-8 md:p-12 pt-0">
          <div className="flex items-center gap-3 text-white mb-6">
            <ShoppingBag size={20} className="text-blue-500" />
            <h3 className="font-bold uppercase text-sm tracking-widest">
              Sản phẩm đã chọn
            </h3>
          </div>

          <div className="space-y-4">
            {order.items.map((item: any) => (
              <div
                key={item.id}
                className="flex items-center gap-6 p-4 bg-white/[0.02] rounded-2xl border border-white/5"
              >
                <div className="w-20 h-24 bg-black rounded-xl overflow-hidden relative">
                  {/* Giả định bạn có mảng images, nếu không có thể thay bằng icon ShoppingBag */}
                  <div className="w-full h-full flex items-center justify-center text-neutral-800">
                    <Package size={24} />
                  </div>
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm mb-1">
                    {item.variant.product.name}
                  </h4>
                  <p className="text-xs text-neutral-500 uppercase tracking-tighter">
                    Size: {item.variant.size} — Số lượng: {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-black text-white">
                    {item.price.toLocaleString()} ₫
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tổng cộng */}
          <div className="mt-12 p-8 bg-white text-black rounded-3xl flex justify-between items-center shadow-2xl shadow-blue-500/10">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-50">
                Tổng thanh toán
              </p>
              <p className="text-xs italic">(Đã bao gồm VAT & Phí ship)</p>
            </div>
            <p className="text-4xl font-black tracking-tighter">
              {order.total.toLocaleString()} ₫
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
