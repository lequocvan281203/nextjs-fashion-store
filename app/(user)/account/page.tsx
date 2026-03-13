"use client";

import { useState, useEffect } from "react";
import {
  User,
  MapPin,
  Package,
  ChevronRight,
  Loader2,
  Save,
  ExternalLink,
  CheckCircle2,
  Clock,
} from "lucide-react";
import Link from "next/link";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState("orders");
  const [userData, setUserData] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]); // 🔥 State lưu đơn hàng
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Lấy thông tin cá nhân
        const profileRes = await fetch("/api/user/profile");
        const profileData = await profileRes.json();
        setUserData(profileData);

        // Lấy lịch sử đơn hàng
        const ordersRes = await fetch("/api/user/orders"); // Đảm bảo bạn đã có API này
        const ordersData = await ordersRes.json();
        setOrders(Array.isArray(ordersData) ? ordersData : []);
      } catch (error) {
        console.error("Lỗi fetch dữ liệu:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/user/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
    if (res.ok) alert("Cập nhật thành công!");
  };

  if (loading)
    return (
      <div className="h-screen flex items-center justify-center bg-neutral-950">
        <Loader2 className="animate-spin text-blue-500" size={40} />
      </div>
    );

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-12">
        <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-500">
          <User size={32} />
        </div>
        <div>
          <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">
            Tài khoản của tôi
          </h1>
          <p className="text-neutral-500 text-sm">
            Quản lý thông tin và theo dõi đơn hàng của bạn
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* SIDEBAR */}
        <aside className="space-y-2">
          {[
            { id: "orders", label: "Đơn hàng của bạn", icon: Package },
            { id: "profile", label: "Thông tin cá nhân", icon: User },
            { id: "address", label: "Địa chỉ đã lưu", icon: MapPin },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl transition-all ${
                activeTab === item.id
                  ? "bg-neutral-900 text-white shadow-xl"
                  : "text-neutral-500 hover:text-neutral-300 hover:bg-white/5"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={18} />
                <span className="font-bold text-sm uppercase tracking-tight">
                  {item.label}
                </span>
              </div>
              {activeTab === item.id && (
                <ChevronRight size={16} className="text-blue-500" />
              )}
            </button>
          ))}
        </aside>

        {/* CONTENT AREA */}
        <div className="lg:col-span-3 bg-neutral-900/40 border border-white/5 rounded-[40px] p-8 md:p-10">
          {/* TAB: LỊCH SỬ ĐƠN HÀNG */}
          {activeTab === "orders" && (
            <div className="space-y-8 animate-in fade-in duration-500">
              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
                <Package className="text-blue-500" /> Lịch sử đơn hàng
              </h3>

              {orders.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-separate border-spacing-y-4">
                    <thead>
                      <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
                        <th className="px-6">Mã đơn</th>
                        <th className="px-6">Ngày đặt</th>
                        <th className="px-6">Tổng tiền</th>
                        <th className="px-6">Trạng thái</th>
                        <th className="px-6">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr
                          key={order.id}
                          className="bg-neutral-900/60 border border-white/5 group hover:bg-neutral-900 transition-colors"
                        >
                          <td className="px-6 py-5 rounded-l-2xl font-bold text-white">
                            #{order.id}
                          </td>
                          <td className="px-6 py-5 text-neutral-400 text-sm">
                            {new Date(order.createdAt).toLocaleDateString(
                              "vi-VN"
                            )}
                          </td>
                          <td className="px-6 py-5 font-black text-white">
                            {order.total?.toLocaleString()} ₫
                          </td>
                          <td className="px-6 py-5">
                            <span
                              className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter flex items-center gap-1.5 w-fit ${
                                order.status === "COMPLETED"
                                  ? "bg-green-500/10 text-green-500"
                                  : "bg-blue-500/10 text-blue-500"
                              }`}
                            >
                              {order.status === "COMPLETED" ? (
                                <CheckCircle2 size={12} />
                              ) : (
                                <Clock size={12} />
                              )}
                              {order.status === "PENDING"
                                ? "Đang xử lý"
                                : "Hoàn thành"}
                            </span>
                          </td>
                          <td className="px-6 py-5 rounded-r-2xl">
                            <Link
                              href={`/account/orders/${order.id}`}
                              className="text-neutral-500 hover:text-white transition-colors flex items-center gap-1 text-xs font-bold uppercase"
                            >
                              Chi tiết <ExternalLink size={14} />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-20 bg-neutral-900/20 rounded-3xl border border-dashed border-neutral-800">
                  <Package
                    className="mx-auto text-neutral-800 mb-4"
                    size={48}
                  />
                  <p className="text-neutral-500 italic">
                    Bạn chưa có đơn hàng nào.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB: THÔNG TIN CÁ NHÂN */}
          {activeTab === "profile" && (
            <form
              onSubmit={handleUpdateProfile}
              className="space-y-8 animate-in fade-in slide-in-from-bottom-4"
            >
              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
                <User className="text-blue-500" /> Chỉnh sửa hồ sơ
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 px-2">
                    Họ và tên
                  </label>
                  <input
                    type="text"
                    value={userData?.name || ""}
                    onChange={(e) =>
                      setUserData({ ...userData, name: e.target.value })
                    }
                    className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-blue-500/50 transition-all outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 px-2">
                    Email
                  </label>
                  <input
                    type="text"
                    value={userData?.email || ""}
                    disabled
                    className="w-full bg-neutral-800/50 border border-white/5 rounded-2xl px-6 py-4 text-neutral-500 cursor-not-allowed outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-neutral-500 px-2">
                    Số điện thoại
                  </label>
                  <input
                    type="text"
                    value={userData?.phone || ""}
                    onChange={(e) =>
                      setUserData({ ...userData, phone: e.target.value })
                    }
                    className="w-full bg-neutral-900 border border-white/5 rounded-2xl px-6 py-4 text-white focus:border-blue-500/50 transition-all outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="flex items-center gap-2 bg-white text-black px-10 py-4 rounded-full font-black uppercase text-xs hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-95"
              >
                <Save size={18} /> Lưu thay đổi
              </button>
            </form>
          )}

          {/* TAB: ĐỊA CHỈ ĐÃ LƯU */}
          {activeTab === "address" && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <h3 className="text-2xl font-black italic uppercase tracking-tighter text-white flex items-center gap-3">
                <MapPin className="text-blue-500" /> Địa chỉ mặc định
              </h3>
              <div className="p-8 bg-neutral-900 border border-white/5 rounded-[32px] relative overflow-hidden group hover:border-blue-500/30 transition-all">
                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-100 transition-opacity">
                  <MapPin size={60} className="text-blue-500" />
                </div>
                <p className="text-neutral-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
                  Địa chỉ giao hàng hiện tại
                </p>
                <p className="text-white text-xl font-bold leading-relaxed max-w-lg">
                  {userData?.address || "Bạn chưa cập nhật địa chỉ giao hàng."}
                </p>
                <button
                  onClick={() => setActiveTab("profile")}
                  className="mt-8 flex items-center gap-2 text-blue-500 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors underline underline-offset-4"
                >
                  Cập nhật địa chỉ mới
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
