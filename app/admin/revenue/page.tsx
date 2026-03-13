"use client";

import { useEffect, useState } from "react";
import RevenueCards from "./RevenueCards";
import TopProductsTable from "./TopProductsTable";
import ExportCSVButton from "./ExportCSVButton";
import RevenueChart from "./RevenueChart";

export default function AdminRevenuePage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/revenue")
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Revenue fetch error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Đang tải doanh thu...</p>;
  if (!data) return <p>Không có dữ liệu doanh thu</p>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Doanh thu</h1>

        <ExportCSVButton
          summary={{
            todayRevenue: data.todayRevenue,
            monthRevenue: data.monthRevenue,
            yearRevenue: data.yearRevenue,
            totalOrders: data.totalOrders,
          }}
          topProducts={data.topProducts}
        />
      </div>

      <RevenueCards data={data} />
      <RevenueChart data={data.yearlyChart} />
      <TopProductsTable products={data.topProducts} />
    </div>
  );
}
