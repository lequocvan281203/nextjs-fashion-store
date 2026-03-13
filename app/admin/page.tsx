export default function AdminDashboard() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">
        <div className="admin-card">
          <p className="text-sm text-gray-500">Doanh thu</p>
          <p className="text-2xl font-bold">300,000 đ</p>
        </div>

        <div className="admin-card">
          <p className="text-sm text-gray-500">Tổng đơn hàng</p>
          <p className="text-2xl font-bold">7</p>
        </div>

        <div className="admin-card">
          <p className="text-sm text-gray-500">Hoàn tất</p>
          <p className="text-2xl font-bold">1</p>
        </div>
      </div>
    </>
  );
}
