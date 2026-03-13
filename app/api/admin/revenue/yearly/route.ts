import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const years = [2024, 2025];

    const result: Record<number, number[]> = {};

    for (const year of years) {
      const monthly = await prisma.$queryRaw<
        { month: number; revenue: number }[]
      >`
        SELECT 
          MONTH(createdAt) as month,
          SUM(total) as revenue
        FROM \`Order\`
        WHERE status = 'Completed'
          AND YEAR(createdAt) = ${year}
        GROUP BY MONTH(createdAt)
        ORDER BY MONTH(createdAt)
      `;

      const data = Array(12).fill(0);
      monthly.forEach((m) => {
        data[m.month - 1] = Number(m.revenue);
      });

      result[year] = data;
    }

    return NextResponse.json({
      labels: [
        "T1",
        "T2",
        "T3",
        "T4",
        "T5",
        "T6",
        "T7",
        "T8",
        "T9",
        "T10",
        "T11",
        "T12",
      ],
      data: result,
    });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { message: "Yearly revenue error" },
      { status: 500 }
    );
  }
}
