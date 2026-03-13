"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

/* =========================
   TYPES
========================= */
type Order = {
  id: number;
  total: number;
  status: string;
  createdAt: string;
};

type User = {
  id: number;
  name?: string;
  email: string;
  phone?: string;
  address?: string;
  role: string;
  createdAt: string;
  orders: Order[];
};

export default function AdminUserDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  /* =========================
     LOAD USER
  ========================= */
  useEffect(() => {
    fetch(`/api/admin/users/${id}`, { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="admin-content">Đang tải...</div>;
  if (!user) return <div className="admin-content">Không tìm thấy user</div>;

  return (
    <div className="space-y-6">
      {/* =========================
          HEADER
      ========================= */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Chi tiết người dùng</h1>

        <button
          className="admin-btn-outline"
          onClick={() => router.push("/admin/users")}
        >
          ← Quay lại
        </button>
      </div>

      {/* =========================
          USER INFO
      ========================= */}
      <div className="admin-card space-y-2">
        <div>
          <b>ID:</b> {user.id}
        </div>
        <div>
          <b>Tên:</b> {user.name || "-"}
        </div>
        <div>
          <b>Email:</b> {user.email}
        </div>
        <div>
          <b>SĐT:</b> {user.phone || "-"}
        </div>
        <div>
          <b>Địa chỉ:</b> {user.address || "-"}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <b>Vai trò:</b>
          <span
            className={`admin-status ${
              user.role === "admin"
                ? "admin-status-active"
                : user.role === "blocked"
                ? "admin-status-inactive"
                : ""
            }`}
          >
            {user.role}
          </span>
        </div>

        <div>
          <b>Ngày tạo:</b>{" "}
          {new Date(user.createdAt).toLocaleDateString("vi-VN")}
        </div>
      </div>

      {/* =========================
          USER ORDERS
      ========================= */}
      <div className="admin-card">
        <h2 className="font-semibold mb-4">Đơn hàng</h2>

        {user.orders.length === 0 ? (
          <p className="text-gray-500">Chưa có đơn hàng</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {user.orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.total.toLocaleString()} đ</td>

                  <td>
                    <span
                      className={`admin-status ${
                        o.status === "Completed"
                          ? "admin-status-active"
                          : "admin-status-inactive"
                      }`}
                    >
                      {o.status}
                    </span>
                  </td>

                  <td>{new Date(o.createdAt).toLocaleDateString("vi-VN")}</td>

                  <td>
                    <button
                      className="admin-action admin-action-edit"
                      onClick={() => router.push(`/admin/orders/${o.id}`)}
                    >
                      Xem
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
