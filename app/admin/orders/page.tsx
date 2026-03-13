import Link from "next/link";

async function getOrders() {
  const res = await fetch("http://localhost:3000/api/admin/orders", {
    cache: "no-store",
  });
  return res.json();
}

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <h1 className="text-2xl font-bold">Quản lý đơn hàng</h1>

      {/* TABLE */}
      <div className="admin-card">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Người nhận</th>
              <th>Tổng tiền</th>
              <th>Trạng thái</th>
              <th style={{ width: 120 }}>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order: any) => (
              <tr key={order.id}>
                <td className="font-medium">#{order.id}</td>

                <td>{order.receiverName}</td>

                <td>{order.total.toLocaleString()} đ</td>

                {/* STATUS */}
                <td>
                  {order.status === "Completed" ? (
                    <span className="admin-status admin-status-active">
                      Hoàn thành
                    </span>
                  ) : (
                    <span className="admin-status admin-status-inactive">
                      Đang xử lý
                    </span>
                  )}
                </td>

                {/* ACTION */}
                <td>
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="admin-action admin-action-edit"
                  >
                    Xem
                  </Link>
                </td>
              </tr>
            ))}

            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-gray-400 py-8">
                  Chưa có đơn hàng
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
