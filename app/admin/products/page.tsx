"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type Product = {
  id: number;
  name: string;
  basePrice: number;
  isActive: boolean;
  variantCount: number;
  totalStock: number;
  category: {
    name: string;
  };
  image: string | null; // 👈 CHỈ 1 ẢNH
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const router = useRouter();

  const loadProducts = async () => {
    const res = await fetch("/api/admin/products");
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const toggleActive = async (id: number, isActive: boolean) => {
    await fetch(`/api/admin/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive }),
    });

    loadProducts();
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Quản lý sản phẩm</h1>

        <button
          className="admin-btn"
          onClick={() => router.push("/admin/products/create")}
        >
          + Thêm sản phẩm
        </button>
      </div>

      {/* TABLE */}
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: 80 }}>Ảnh</th>
              <th>Tên</th>
              <th>Danh mục</th>
              <th>Giá</th>
              <th>Variant</th>
              <th>Tổng tồn</th>
              <th>Trạng thái</th>
              <th style={{ width: 260 }}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                {/* IMAGE */}
                <td className="image-cell">
                  <div className="admin-image-wrapper">
                    {p.image ? (
                      <img src={p.image} alt={p.name} />
                    ) : (
                      <span className="text-xs text-gray-400">No image</span>
                    )}
                  </div>
                </td>

                <td className="font-medium">{p.name}</td>
                <td className="text-gray-500">{p.category?.name || "-"}</td>
                <td>{p.basePrice.toLocaleString()} đ</td>

                <td>
                  <span className="admin-badge admin-badge-info">
                    {p.variantCount}
                  </span>
                </td>

                <td>
                  {p.totalStock > 0 ? (
                    <span className="admin-badge admin-badge-active">
                      {p.totalStock}
                    </span>
                  ) : (
                    <span className="admin-badge admin-badge-inactive">
                      Hết hàng
                    </span>
                  )}
                </td>

                <td>
                  <button
                    onClick={() => toggleActive(p.id, !p.isActive)}
                    className={`admin-status ${
                      p.isActive
                        ? "admin-status-active"
                        : "admin-status-inactive"
                    }`}
                  >
                    {p.isActive ? "Đang bán" : "Ẩn"}
                  </button>
                </td>

                <td>
                  <div className="admin-actions">
                    <button
                      className="admin-action admin-action-edit"
                      onClick={() =>
                        router.push(`/admin/products/${p.id}/edit`)
                      }
                    >
                      Sửa
                    </button>

                    <button
                      className="admin-action admin-action-variant"
                      onClick={() =>
                        router.push(`/admin/products/${p.id}/variants`)
                      }
                    >
                      Variant
                    </button>

                    <button
                      className="admin-action admin-action-delete"
                      onClick={async () => {
                        const ok = confirm(`Xóa sản phẩm "${p.name}"?`);
                        if (!ok) return;

                        const res = await fetch(`/api/admin/products/${p.id}`, {
                          method: "DELETE",
                        });

                        const data = await res.json();

                        if (!res.ok) {
                          alert(data.message || "Không thể xóa sản phẩm");
                          return;
                        }

                        loadProducts();
                      }}
                    >
                      Xóa
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td colSpan={8} className="text-center text-gray-400 py-8">
                  Chưa có sản phẩm
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
