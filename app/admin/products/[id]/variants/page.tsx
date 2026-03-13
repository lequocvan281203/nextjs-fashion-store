"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

/* =========================
   TYPES
========================= */
type Variant = {
  id: number;
  size: string;
  color: string;
  stock: number;
  price?: number;
  isActive: boolean;
};

export default function ProductVariantsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();

  const productId = Number(id);

  const [variants, setVariants] = useState<Variant[]>([]);
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");

  /* =========================
     LOAD
  ========================= */
  const load = async () => {
    const res = await fetch(`/api/admin/products/${productId}/variants`);
    const data = await res.json();
    setVariants(data);
  };

  useEffect(() => {
    if (!productId) return;
    load();
  }, [productId]);

  /* =========================
     ADD VARIANT
  ========================= */
  const addVariant = async () => {
    if (!size || !color || !stock) {
      alert("Vui lòng nhập đủ size, màu, tồn kho");
      return;
    }

    const res = await fetch(`/api/admin/products/${productId}/variants`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        size,
        color,
        stock: Number(stock),
        price: price ? Number(price) : null,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Không thể tạo variant");
      return;
    }

    setSize("");
    setColor("");
    setStock("");
    setPrice("");
    load();
  };

  /* =========================
     DELETE VARIANT
  ========================= */
  const deleteVariant = async (variant: Variant) => {
    if (!confirm(`Xóa variant ${variant.size} - ${variant.color}?`)) return;

    const res = await fetch(`/api/admin/variants/${variant.id}`, {
      method: "DELETE",
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Không thể xoá variant");
      return;
    }

    load();
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* HEADER */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => router.push("/admin/products")}
          className="admin-btn-secondary"
        >
          ← Quay về sản phẩm
        </button>

        <h1 className="text-2xl font-bold">Variant sản phẩm</h1>
      </div>

      {/* ADD VARIANT */}
      <div className="admin-card space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <input
            className="admin-input"
            placeholder="Size (S, M, L)"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          />
          <input
            className="admin-input"
            placeholder="Màu (Đen, Trắng)"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <input
            className="admin-input"
            type="number"
            placeholder="Tồn kho"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
          <input
            className="admin-input"
            type="number"
            placeholder="Giá (để trống = giá gốc)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <button className="admin-btn" onClick={addVariant}>
          + Thêm variant
        </button>
      </div>

      {/* LIST */}
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Size</th>
              <th>Màu</th>
              <th>Giá</th>
              <th>Tồn</th>
              <th>Trạng thái</th>
              <th style={{ width: 120 }}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {variants.map((v) => (
              <tr key={v.id}>
                <td>{v.size}</td>
                <td>{v.color}</td>
                <td>{v.price ? `${v.price.toLocaleString()} đ` : "Giá gốc"}</td>
                <td>{v.stock}</td>
                <td>{v.isActive ? "Đang bán" : "Ẩn"}</td>
                <td>
                  <button
                    className="admin-action admin-action-delete"
                    onClick={() => deleteVariant(v)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}

            {variants.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center text-gray-400 py-6">
                  Chưa có variant
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
