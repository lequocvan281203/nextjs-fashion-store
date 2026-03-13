import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const now = new Date();

  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  const startOfYear = new Date(now.getFullYear(), 0, 1);

  // =========================
  // 1. LẤY TOÀN BỘ ORDERITEM (COMPLETED)
  // =========================
  const orderItems = await prisma.orderItem.findMany({
    where: {
      order: {
        status: "Completed",
      },
    },
    include: {
      order: {
        select: {
          createdAt: true,
        },
      },
      variant: {
        include: {
          product: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
  });

  // =========================
  // 2. TÍNH DOANH THU
  // =========================
  let todayRevenue = 0;
  let monthRevenue = 0;
  let yearRevenue = 0;

  const productMap = new Map<
    number,
    { productId: number; name: string; sold: number; revenue: number }
  >();

  for (const item of orderItems) {
    const amount = item.price * item.quantity;
    const createdAt = new Date(item.order.createdAt);

    // Today
    if (createdAt >= startOfToday) {
      todayRevenue += amount;
    }

    // Month
    if (createdAt >= startOfMonth) {
      monthRevenue += amount;
    }

    // Year
    if (createdAt >= startOfYear) {
      yearRevenue += amount;
    }

    // Top products
    const product = item.variant.product;
    if (!product) continue;

    if (!productMap.has(product.id)) {
      productMap.set(product.id, {
        productId: product.id,
        name: product.name,
        sold: 0,
        revenue: 0,
      });
    }

    const p = productMap.get(product.id)!;
    p.sold += item.quantity;
    p.revenue += amount;
  }

  const topProducts = Array.from(productMap.values())
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 10);

  // =========================
  // 3. TỔNG ĐƠN HÀNG
  // =========================
  const totalOrders = await prisma.order.count({
    where: { status: "Completed" },
  });

  return NextResponse.json({
    todayRevenue,
    monthRevenue,
    yearRevenue,
    totalOrders,
    topProducts,
  });
}
