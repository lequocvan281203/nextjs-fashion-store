import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const year = Number(searchParams.get("year"));

    if (!year) {
      return NextResponse.json(
        { message: "Year is required" },
        { status: 400 }
      );
    }

    const getYearData = async (y: number) => {
      const result = Array(12).fill(0);

      const orders = await prisma.order.findMany({
        where: {
          status: "Completed",
          createdAt: {
            gte: new Date(y, 0, 1),
            lte: new Date(y, 11, 31, 23, 59, 59),
          },
        },
        select: {
          total: true,
          createdAt: true,
        },
      });

      orders.forEach((order) => {
        const month = new Date(order.createdAt).getMonth();
        result[month] += order.total;
      });

      return result;
    };

    const currentYear = await getYearData(year);
    const lastYear = await getYearData(year - 1);

    return NextResponse.json({
      currentYear,
      lastYear,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
