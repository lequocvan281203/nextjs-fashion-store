"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";

/* =========================
   TYPES
========================= */
type Category = {
  id: number;
  name: string;
};

type ProductImage = {
  id: number;
  url: string;
};

export default function EditProductPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [categories, setCategories] = useState<Category[]>([]);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [basePrice, setBasePrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [description, setDescription] = useState("");
  const [isActive, setIsActive] = useState(true);

  /* =========================
     LOAD DATA
  ========================= */
  const loadImages = async () => {
    const res = await fetch(`/api/admin/products/${id}/images`);
    setImages(await res.json());
  };

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/products/${id}`).then((res) => res.json()),
      fetch("/api/admin/categories").then((res) => res.json()),
    ]).then(([product, categories]) => {
      setName(product.name);
      setBasePrice(String(product.basePrice));
      setCategoryId(String(product.categoryId));
      setDescription(product.description || "");
      setIsActive(product.isActive);
      setCategories(categories);
      setLoading(false);
    });

    loadImages();
  }, [id]);

  /* =========================
     SUBMIT PRODUCT
  ========================= */
  const handleSubmit = async () => {
    if (!name || !basePrice || !categoryId) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        basePrice,
        categoryId,
        description,
        isActive,
      }),
    });

    if (!res.ok) {
      alert("Cập nhật thất bại");
      return;
    }

    router.push("/admin/products");
  };

  /* =========================
     UPLOAD IMAGE
  ========================= */
  const uploadImage = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    await fetch(`/api/admin/products/${id}/images`, {
      method: "POST",
      body: formData,
    });

    loadImages();
  };

  /* =========================
     DELETE IMAGE
  ========================= */
  const deleteImage = async (imageId: number) => {
    if (!confirm("Xóa ảnh này?")) return;

    await fetch(`/api/admin/products/images/${imageId}`, {
      method: "DELETE",
    });

    loadImages();
  };

  if (loading) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="max-w-3xl space-y-6">
      <h1 className="text-2xl font-bold">Chỉnh sửa sản phẩm</h1>

      {/* =========================
          PRODUCT FORM
      ========================= */}
      <div className="admin-card space-y-5">
        {/* NAME */}
        <div className="space-y-1">
          <label className="admin-label">Tên sản phẩm *</label>
          <input
            className="admin-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* PRICE */}
        <div className="space-y-1">
          <label className="admin-label">Giá gốc *</label>
          <input
            type="number"
            className="admin-input"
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

        {/* ACTION */}
        <div className="flex gap-3 pt-4">
          <button className="admin-btn" onClick={handleSubmit}>
            Lưu thay đổi
          </button>

          <button className="admin-btn-secondary" onClick={() => router.back()}>
            Hủy
          </button>
        </div>
      </div>

      {/* =========================
    PRODUCT IMAGES
========================= */}
      <div className="admin-card space-y-4">
        <h2 className="font-semibold text-lg">Ảnh sản phẩm</h2>

        {/* UPLOAD */}
        <div className="admin-upload">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                uploadImage(e.target.files[0]);
              }
            }}
          />
          <span className="text-sm text-gray-500">PNG, JPG – tối đa 5MB</span>
        </div>

        {images.length === 0 && (
          <p className="text-sm text-gray-500">Chưa có ảnh</p>
        )}

        {/* GRID */}
        <div className="admin-image-grid">
          {images.map((img) => (
            <div key={img.id} className="admin-image-item">
              <img src={img.url} alt="Product image" />

              <button
                className="admin-image-delete"
                onClick={() => deleteImage(img.id)}
              >
                Xóa
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
