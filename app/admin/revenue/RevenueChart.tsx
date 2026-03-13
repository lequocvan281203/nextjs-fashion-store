"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

type Props = {
  data: {
    month: number;
    year: number;
    revenue: number;
  }[];
};

export default function RevenueChart({ data }: Props) {
  if (!data || data.length === 0) {
    return (
      <div className="admin-card text-gray-500">Không có dữ liệu biểu đồ</div>
    );
  }

  // ====== XỬ LÝ DATA ĐÚNG CÁCH ======
  const months = Array.from(new Set(data.map((d) => d.month))).sort(
    (a, b) => a - b
  );

  const revenue2024 = months.map(
    (m) => data.find((d) => d.month === m && d.year === 2024)?.revenue ?? 0
  );

  const revenue2025 = months.map(
    (m) => data.find((d) => d.month === m && d.year === 2025)?.revenue ?? 0
  );

  const chartData = {
    labels: months.map((m) => `Tháng ${m}`),
    datasets: [
      {
        label: "Doanh thu 2024",
        data: revenue2024,
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.2)",
        tension: 0.3,
      },
      {
        label: "Doanh thu 2025",
        data: revenue2025,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.3,
      },
    ],
  };

  return (
    <div className="admin-card">
      <h2 className="font-semibold mb-4">So sánh doanh thu 2024 vs 2025</h2>
      <Line data={chartData} />
    </div>
  );
}
