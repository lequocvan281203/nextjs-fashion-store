import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const limit = Number(searchParams.get("limit")) || 5;

    // 1️⃣ Group theo variantId
    const grouped = await prisma.orderItem.groupBy({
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
      take: limit,
    });

    // 2️⃣ Lấy product từ variant
    const result = await Promise.all(
      grouped.map(async (g) => {
        const variant = await prisma.productVariant.findUnique({
          where: { id: g.variantId },
          include: {
            product: {
              select: { id: true, name: true },
            },
          },
        });

        return {
          productId: variant?.product.id,
          name: variant?.product.name || "Unknown",
          quantitySold: g._sum.quantity || 0,
          revenue: g._sum.price || 0,
        };
      })
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
