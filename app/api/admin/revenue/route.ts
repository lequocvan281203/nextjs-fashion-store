import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // ======================
    // SUMMARY
    // ======================
    const today = await prisma.order.aggregate({
      _sum: { total: true },
      where: {
        status: "Completed",
        createdAt: {
          gte: new Date(new Date().setHours(0, 0, 0, 0)),
        },
      },
    });

    const month = await prisma.order.aggregate({
      _sum: { total: true },
      where: {
        status: "Completed",
        createdAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        },
      },
    });

    const year = await prisma.order.aggregate({
      _sum: { total: true },
      where: {
        status: "Completed",
        createdAt: {
          gte: new Date(new Date().getFullYear(), 0, 1),
        },
      },
    });

    const totalOrders = await prisma.order.count({
      where: { status: "Completed" },
    });

    // ======================
    // YEARLY CHART (2024 vs 2025)
    // ======================
    const yearlyRaw = await prisma.order.groupBy({
      by: ["createdAt"],
      where: {
        status: "Completed",
        createdAt: {
          gte: new Date("2024-01-01"),
          lte: new Date("2025-12-31"),
        },
      },
      _sum: { total: true },
    });

    const yearlyChart = yearlyRaw.map((r) => ({
      year: r.createdAt.getFullYear(),
      month: r.createdAt.getMonth() + 1,
      revenue: r._sum.total ?? 0,
    }));

    // ======================
    // TOP PRODUCTS
    // ======================
    const topProducts = await prisma.orderItem.groupBy({
      by: ["variantId"],
      _sum: {
        quantity: true,
        price: true,
      },
      orderBy: {
        _sum: {
          quantity: "desc",
        },
      },
      take: 5,
    });

    const products = await Promise.all(
      topProducts.map(async (p) => {
        const variant = await prisma.productVariant.findUnique({
          where: { id: p.variantId },
          include: { product: true },
        });

        return {
          productId: variant?.product.id,
          name: variant?.product.name ?? "Unknown",
          quantitySold: p._sum.quantity ?? 0,
          revenue: p._sum.price ?? 0,
        };
      })
    );

    return NextResponse.json({
      todayRevenue: today._sum.total ?? 0,
      monthRevenue: month._sum.total ?? 0,
      yearRevenue: year._sum.total ?? 0,
      totalOrders,
      yearlyChart, // 🔥 BẮT BUỘC PHẢI CÓ
      topProducts: products,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Revenue error" }, { status: 500 });
  }
}
