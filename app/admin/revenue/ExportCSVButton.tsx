"use client";

type Props = {
  summary: {
    todayRevenue: number;
    monthRevenue: number;
    yearRevenue: number;
    totalOrders: number;
  };
  topProducts: {
    name: string;
    quantitySold: number;
    revenue: number;
  }[];
};

export default function ExportCSVButton({ summary, topProducts }: Props) {
  function exportCSV() {
    const rows: string[] = [];

    /* ===== SUMMARY ===== */
    rows.push("THỐNG KÊ DOANH THU");
    rows.push("Chỉ số,Giá trị");
    rows.push(`Doanh thu hôm nay,${summary.todayRevenue}`);
    rows.push(`Doanh thu tháng này,${summary.monthRevenue}`);
    rows.push(`Doanh thu năm nay,${summary.yearRevenue}`);
    rows.push(`Tổng đơn hàng,${summary.totalOrders}`);
    rows.push("");

    /* ===== TOP PRODUCTS ===== */
    rows.push("SẢN PHẨM BÁN CHẠY");
    rows.push("Sản phẩm,Đã bán,Doanh thu");

    topProducts.forEach((p) => {
      rows.push(`${p.name},${p.quantitySold},${p.revenue}`);
    });

    /* ===== CREATE FILE ===== */
    const csvContent = "\uFEFF" + rows.join("\n"); // UTF-8 BOM cho Excel
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `doanh-thu-${new Date().toISOString().slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <button className="admin-btn" onClick={exportCSV}>
      Xuất CSV
    </button>
  );
}
