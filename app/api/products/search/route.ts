import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q");

    if (!query) {
      return NextResponse.json([]);
    }

    const products = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query } }, // Tìm theo tên
          { description: { contains: query } }, // Tìm theo mô tả
        ],
        isActive: true, // Chỉ lấy sản phẩm đang hoạt động
      },
      include: {
        images: { take: 1 },
      },
      take: 10, // Giới hạn 10 kết quả tìm nhanh
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: "Lỗi tìm kiếm" }, { status: 500 });
  }
}
