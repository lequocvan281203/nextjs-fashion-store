"use client";

type Props = {
  data: {
    todayRevenue: number;
    monthRevenue: number;
    yearRevenue: number;
    totalOrders: number;
  };
};

export default function RevenueCards({ data }: Props) {
  const cards = [
    { label: "Doanh thu hôm nay", value: data.todayRevenue },
    { label: "Doanh thu tháng này", value: data.monthRevenue },
    { label: "Doanh thu năm nay", value: data.yearRevenue },
    {
      label: "Tổng đơn hàng",
      value: data.totalOrders,
      isOrder: true,
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="admin-card col-span-1 flex flex-col justify-center"
        >
          <div className="text-sm text-gray-500">{c.label}</div>
          <div className="text-2xl font-bold mt-1">
            {c.isOrder
              ? c.value.toLocaleString()
              : `${c.value.toLocaleString()} đ`}
          </div>
        </div>
      ))}
    </div>
  );
}
