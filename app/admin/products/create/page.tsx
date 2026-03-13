"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Category = {
  id: number;
  name: string;
};

export default function CreateProductPage() {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    fetch("/api/admin/categories")
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  const handleSubmit = async () => {
    if (!name || !basePrice || !categoryId) {
      alert("Vui lòng nhập đầy đủ thông tin bắt buộc");
      return;
    }

    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        basePrice,
        categoryId,
        description,
        isActive,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Lỗi tạo sản phẩm");
      return;
    }

    router.push("/admin/products");
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Thêm sản phẩm</h1>

      <div className="admin-card space-y-5">
        {/* TÊN */}
        <div className="space-y-1">
          <label className="admin-label">Tên sản phẩm *</label>
          <input
            className="admin-input"
            placeholder="VD: Áo thun basic"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* GIÁ */}
        <div className="space-y-1">
          <label className="admin-label">Giá gốc (VNĐ) *</label>
          <input
            type="number"
            className="admin-input"
            placeholder="VD: 150000"
            value={basePrice}
            onChange={(e) => setBasePrice(e.target.value)}
          />
        </div>

        {/* CATEGORY */}
        <div className="space-y-1">
          <label className="admin-label">Danh mục *</label>
          <select
            className="admin-input"
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
          >
            <option value="">-- Chọn danh mục --</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* DESCRIPTION */}
        <div className="space-y-1">
          <label className="admin-label">Mô tả</label>
          <textarea
            rows={4}
            className="admin-input"
            placeholder="Mô tả ngắn về sản phẩm"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        {/* STATUS */}
        <div className="flex items-center gap-2 pt-2">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          <span>Đang bán</span>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3 pt-4">
          <button className="admin-btn" onClick={handleSubmit}>
            Tạo sản phẩm
          </button>

          <button className="admin-btn-secondary" onClick={() => router.back()}>
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}
