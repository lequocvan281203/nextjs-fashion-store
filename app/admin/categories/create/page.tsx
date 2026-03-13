"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CreateCategoryPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const parentFromUrl = searchParams.get("parentId") || "";

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [parentId, setParentId] = useState(parentFromUrl);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/categories/parents")
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  const handleSubmit = async () => {
    if (!name || !slug) {
      alert("Nhập đầy đủ thông tin");
      return;
    }

    await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        slug,
        parentId: parentId || null,
      }),
    });

    router.push("/admin/categories");
  };

  return (
    <div className="admin-form space-y-6">
      <h1 className="text-2xl font-bold">Tạo danh mục</h1>

      <div className="admin-card space-y-5">
        <div className="admin-form-group">
          <label>Tên danh mục</label>
          <input
            className="admin-input"
            placeholder="VD: Áo thun"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="admin-form-group">
          <label>Slug</label>
          <input
            className="admin-input"
            placeholder="VD: ao-thun"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
          />
        </div>

        <div className="admin-form-group">
          <label>Danh mục cha</label>
          <select
            className="admin-input"
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
          >
            <option value="">-- Root --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="admin-form-actions">
          <button onClick={handleSubmit} className="admin-btn">
            Tạo danh mục
          </button>

          <button onClick={() => router.back()} className="admin-btn-secondary">
            Hủy
          </button>
        </div>
      </div>
    </div>
  );
}
