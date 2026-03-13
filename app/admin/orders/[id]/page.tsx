import OrderStatusSelect from "./OrderStatusSelect";

type Props = {
  params: Promise<{ id: string }>;
};

async function getOrder(id: number) {
  const res = await fetch(`http://localhost:3000/api/admin/orders/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function OrderDetailPage({ params }: Props) {
  const { id } = await params;
  const orderId = Number(id);
  const order = await getOrder(orderId);

  if (!order) {
    return <div className="admin-content">Không tìm thấy đơn hàng</div>;
  }

  return (
    <div className="space-y-6">
      {/* =========================
          HEADER
      ========================= */}
      <h1 className="text-2xl font-bold">Đơn hàng #{order.id}</h1>

      {/* =========================
          ORDER INFO
      ========================= */}
      <div className="admin-card">
        <div className="grid grid-cols-2 gap-x-8 gap-y-4">
          <div>
            <div className="text-sm text-gray-500">Người nhận:</div>
            <div className="font-medium">{order.receiverName}</div>
          </div>

          <div>
            <div className="text-sm text-gray-500">SĐT:</div>
            <div className="font-medium">{order.phone}</div>
          </div>

          <div className="col-span-2">
            <div className="text-sm text-gray-500">Địa chỉ:</div>
            <div className="font-medium">{order.address}</div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500">Trạng thái: </span>

            <span
              className={`admin-status ${
                order.status === "Completed"
                  ? "admin-status-active"
                  : "admin-status-inactive"
              }`}
            >
              {order.status === "Completed" ? "Hoàn thành" : "Đang xử lý"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500"></span>
            <OrderStatusSelect
              orderId={order.id}
              currentStatus={order.status}
            />
          </div>
        </div>
      </div>

      {/* =========================
          ORDER ITEMS
      ========================= */}
      <div className="admin-card">
        <h2 className="font-semibold mb-4">Sản phẩm</h2>

        <table className="admin-table">
          <thead>
            <tr>
              <th style={{ width: 80 }}>Ảnh</th>
              <th>Sản phẩm</th>
              <th>Phân loại</th>
              <th>Số lượng</th>
              <th>Giá</th>
            </tr>
          </thead>

          <tbody>
            {order.items.map((item: any) => {
              const image = item.variant.product.images?.[0]?.url;

              return (
                <tr key={item.id}>
                  {/* IMAGE */}
                  <td>
                    <div className="admin-image-wrapper">
                      {image ? (
                        <img src={image} alt={item.variant.product.name} />
                      ) : (
                        <span className="text-xs text-gray-400">No image</span>
                      )}
                    </div>
                  </td>

                  <td className="font-medium">{item.variant.product.name}</td>

                  <td>
                    Size {item.variant.size}
                    {item.variant.color && ` / ${item.variant.color}`}
                  </td>

                  <td>{item.quantity}</td>

                  <td>{item.price.toLocaleString()} đ</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
