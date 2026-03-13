"use client";

import { useRouter } from "next/navigation";

type Props = {
  users: any[];
};

export default function UserTable({ users }: Props) {
  const router = useRouter(); // ✅ BẮT BUỘC

  async function updateRole(id: number, role: string) {
    await fetch(`/api/admin/users/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    });

    location.reload();
  }

  return (
    <div className="admin-card">
      <table className="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Email</th>
            <th>SĐT</th>
            <th>Role</th>
            <th>Ngày tạo</th>
            <th style={{ width: 220 }}>Hành động</th>
          </tr>
        </thead>

        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name || "-"}</td>
              <td>{u.email}</td>
              <td>{u.phone || "-"}</td>

              <td>
                <span
                  className={`admin-status ${
                    u.role === "admin"
                      ? "admin-status-active"
                      : u.role === "blocked"
                      ? "admin-status-inactive"
                      : "admin-status"
                  }`}
                >
                  {u.role}
                </span>
              </td>

              <td>{new Date(u.createdAt).toLocaleDateString("vi-VN")}</td>

              <td>
                <div className="flex items-center gap-2">
                  {/* ✅ BUTTON XEM */}
                  <button
                    className="admin-action admin-action-edit"
                    onClick={() => router.push(`/admin/users/${u.id}`)}
                  >
                    Xem
                  </button>

                  {/* ✅ KHÓA / MỞ */}
                  {u.role !== "blocked" ? (
                    <button
                      className="admin-action admin-action-delete"
                      onClick={() => {
                        if (confirm("Khóa user này?")) {
                          updateRole(u.id, "blocked");
                        }
                      }}
                    >
                      Khóa
                    </button>
                  ) : (
                    <button
                      className="admin-action admin-action-child"
                      onClick={() => updateRole(u.id, "user")}
                    >
                      Mở
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
