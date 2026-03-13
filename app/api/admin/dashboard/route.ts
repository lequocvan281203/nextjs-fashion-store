import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Tổng doanh thu (chỉ tính đơn Completed)
    const revenue = await prisma.order.aggregate({
      _sum: { total: true },
      where: { status: "Completed" },
    });

    // Tổng số đơn
    const totalOrders = await prisma.order.count();

    // Đếm đơn theo trạng thái
    const statusCount = await prisma.order.groupBy({
      by: ["status"],
      _count: { _all: true },
    });

    // Top sản phẩm bán chạy
    const topProducts = await prisma.orderItem.groupBy({
      by: ["variantId"],
      _sum: { quantity: true },
      orderBy: {
        _sum: { quantity: "desc" },
      },
      take: 5,
    });

    const products = await Promise.all(
      topProducts.map(async (item) => {
        const variant = await prisma.productVariant.findUnique({
          where: { id: item.variantId },
          include: { product: true },
        });

        return {
          name: variant?.product.name,
          size: variant?.size,
          color: variant?.color,
          sold: item._sum.quantity,
        };
      })
    );

    return NextResponse.json({
      revenue: revenue._sum.total || 0,
      totalOrders,
      statusCount,
      topProducts: products,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Dashboard error" }, { status: 500 });
  }
}
