"use client";

type Props = {
  orderId: number;
  currentStatus: string;
};

export default function OrderStatusSelect({ orderId, currentStatus }: Props) {
  async function handleChange(status: string) {
    await fetch(`/api/admin/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    location.reload();
  }

  return (
    <div className="flex items-center gap-3 mt-3">
      <span className="text-sm text-gray-500 whitespace-nowrap">Cập nhật:</span>

      <div className="relative inline-block">
        <select
          defaultValue={currentStatus}
          onChange={(e) => handleChange(e.target.value)}
          className="admin-select-sm appearance-none"
        >
          <option value="Pending">Pending</option>
          <option value="Shipping">Shipping</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">
          
        </span>
      </div>
    </div>
  );
}
