import UserTable from "./UserTable";

async function getUsers() {
  const res = await fetch("http://localhost:3000/api/admin/users", {
    cache: "no-store",
  });
  return res.json();
}

export default async function AdminUsersPage() {
  const users = await getUsers();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Quản lý người dùng</h1>

      <UserTable users={users} />
    </div>
  );
}
