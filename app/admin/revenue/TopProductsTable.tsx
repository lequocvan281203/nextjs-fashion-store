"use client";

import { useEffect, useState } from "react";

export default function TopProductsTable() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/admin/revenue/top-products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <div className="admin-card">
      <h2 className="font-semibold mb-4">Sản phẩm bán chạy</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Sản phẩm</th>
            <th>Đã bán</th>
            <th>Doanh thu</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td className="font-medium">{p.name}</td>
              <td>{p.quantitySold}</td>
              <td>{p.revenue.toLocaleString()} đ</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
