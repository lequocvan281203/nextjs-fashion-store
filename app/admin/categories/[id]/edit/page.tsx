"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Category = {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  isActive: boolean;
};

export default function EditCategoryPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [parentId, setParentId] = useState<string>("");
  const [isActive, setIsActive] = useState(true);

  const [categories, setCategories] = useState<Category[]>([]);

  /* =========================
     LOAD DATA
  ========================= */
  useEffect(() => {
    async function fetchData() {
      try {
        const [catRes, listRes] = await Promise.all([
          fetch(`/api/admin/categories/${id}`),
          fetch("/api/admin/categories/parents"),
        ]);

        if (!catRes.ok) throw new Error("Không tìm thấy danh mục");

        const cat: Category = await catRes.json();
        const list: Category[] = await listRes.json();

        setName(cat.name);
        setSlug(cat.slug);
        setParentId(cat.parentId ? String(cat.parentId) : "");
        setIsActive(cat.isActive);

        // ❗ loại bỏ chính nó khỏi danh sách cha
        setCategories(list.filter((c) => c.id !== cat.id));
      } catch (err) {
        alert("Lỗi tải dữ liệu");
        router.push("/admin/categories");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [id, router]);

  /* =========================
     SUBMIT
  ========================= */
  async function handleSubmit() {
    if (!name || !slug) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    setSaving(true);

    const res = await fetch(`/api/admin/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        slug,
        parentId: parentId || null,
        isActive,
      }),
    });

    setSaving(false);

    if (!res.ok) {
      alert("Cập nhật thất bại");
      return;
    }

    router.push("/admin/categories");
  }

  if (loading) {
    return <div className="text-gray-500">Đang tải dữ liệu...</div>;
  }

  /* =========================
     UI
  ========================= */
  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold">Chỉnh sửa danh mục</h1>
        <p className="text-sm text-gray-500">
          Cập nhật thông tin danh mục sản phẩm
        </p>
      </div>

      <div className="admin-card space-y-5">
        {/* Tên */}
        <div>
          <label className="block text-sm font-medium mb-1">Tên danh mục</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="VD: Áo thun"
            className="admin-input"
          />
        </div>

        {/* Slug */}
        <div>
          <label className="block text-sm font-medium mb-1">Slug</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="VD: ao-thun"
            className="admin-input"
          />
        </div>

        {/* Parent */}
        <div>
          <label className="block text-sm font-medium mb-1">Danh mục cha</label>
          <select
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
            className="admin-input"
          >
            <option value="">-- Root --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Active */}
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
          />
          <span className="text-sm">Đang hoạt động</span>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="admin-btn"
          >
            {saving ? "Đang lưu..." : "Lưu thay đổi"}
          </button>

          <button
            onClick={() => router.push("/admin/categories")}
            className="admin-btn-secondary"
          >
            Huỷ
          </button>
        </div>
      </div>
    </div>
  );
}
