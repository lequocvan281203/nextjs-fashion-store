"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/* =========================
   TYPES
========================= */
type Category = {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  isActive: boolean;
  productCount: number;
  children?: Category[];
};

/* =========================
   BUILD TREE (KHÔNG MUTATE)
========================= */
function buildTree(categories: Category[]) {
  const map = new Map<number, Category>();
  const roots: Category[] = [];

  // clone sạch
  categories.forEach((cat) => {
    map.set(cat.id, { ...cat, children: [] });
  });

  categories.forEach((cat) => {
    const node = map.get(cat.id)!;

    if (cat.parentId) {
      const parent = map.get(cat.parentId);
      parent?.children?.push(node);
    } else {
      roots.push(node);
    }
  });

  return roots;
}

/* =========================
   CATEGORY ROW (RECURSIVE)
========================= */
function CategoryRow({
  category,
  level = 0,
  router,
  onToggle,
  onReload,
}: {
  category: Category;
  level?: number;
  router: any;
  onToggle: (id: number, isActive: boolean) => Promise<void>;
  onReload: () => Promise<void>;
}) {
  return (
    <>
      <tr className={level > 0 ? "bg-gray-50" : ""}>
        {/* NAME */}
        <td>
          <div
            className="flex items-center gap-2"
            style={{ paddingLeft: level * 28 }}
          >
            {level > 0 && <span className="text-gray-400 select-none">└─</span>}

            <span className={level === 0 ? "font-semibold" : "text-gray-700"}>
              {category.name}
            </span>
          </div>
        </td>

        {/* SLUG */}
        <td className="text-gray-500">{category.slug}</td>

        {/* PRODUCT COUNT */}
        <td>
          <span
            className={`admin-count ${
              category.productCount > 0
                ? "admin-count-has"
                : "admin-count-empty"
            }`}
          >
            {category.productCount}
          </span>
        </td>

        {/* STATUS */}
        <td>
          <button
            onClick={() => onToggle(category.id, !category.isActive)}
            className={`admin-status ${
              category.isActive
                ? "admin-status-active"
                : "admin-status-inactive"
            }`}
          >
            {category.isActive ? "Đang dùng" : "Ẩn"}
          </button>
        </td>

        {/* ACTIONS */}
        <td>
          <div className="flex gap-2">
            <button
              className="admin-action admin-action-edit"
              onClick={() =>
                router.push(`/admin/categories/${category.id}/edit`)
              }
            >
              Sửa
            </button>

            <button
              disabled={!category.isActive}
              className={`admin-action admin-action-child ${
                !category.isActive ? "opacity-40 cursor-not-allowed" : ""
              }`}
              onClick={() =>
                router.push(`/admin/categories/create?parentId=${category.id}`)
              }
            >
              + Con
            </button>

            <button
              className="admin-action admin-action-delete"
              onClick={async () => {
                if (!confirm(`Xóa danh mục "${category.name}"?`)) return;

                const res = await fetch(
                  `/api/admin/categories/${category.id}`,
                  { method: "DELETE" }
                );

                const data = await res.json();

                if (!res.ok) {
                  alert(data.message || "Không thể xoá danh mục");
                  return;
                }

                await onReload();
              }}
            >
              Xóa
            </button>
          </div>
        </td>
      </tr>

      {/* CHILDREN */}
      {category.children?.map((child) => (
        <CategoryRow
          key={child.id}
          category={child}
          level={level + 1}
          router={router}
          onToggle={onToggle}
          onReload={onReload}
        />
      ))}
    </>
  );
}

/* =========================
   PAGE
========================= */
export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const router = useRouter();

  const loadCategories = async () => {
    const res = await fetch("/api/admin/categories");
    const data = await res.json();
    setCategories(data);
  };

  useEffect(() => {
    loadCategories();
  }, []);

  /* ===== TOGGLE ACTIVE ===== */
  const toggleActive = async (id: number, isActive: boolean) => {
    await fetch(`/api/admin/categories/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive }),
    });

    await loadCategories(); // 🔥 BẮT BUỘC
  };

  const tree = buildTree(categories);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Quản lý danh mục</h1>

        <button
          className="admin-btn"
          onClick={() => router.push("/admin/categories/create")}
        >
          + Thêm danh mục
        </button>
      </div>

      {/* TABLE */}
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Tên danh mục</th>
              <th>Slug</th>
              <th>Sản phẩm</th>
              <th>Trạng thái</th>
              <th style={{ width: 280 }}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {tree.map((cat) => (
              <CategoryRow
                key={cat.id}
                category={cat}
                router={router}
                onToggle={toggleActive}
                onReload={loadCategories}
              />
            ))}

            {tree.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-gray-400 py-8">
                  Chưa có danh mục
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
