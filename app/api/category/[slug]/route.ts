import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;

    // 1. Tìm danh mục hiện tại và lấy danh sách ID của các danh mục con trực tiếp
    const category = await prisma.category.findUnique({
      where: { slug },
      include: {
        children: {
          select: { id: true },
        },
      },
    });

    if (!category) {
      return NextResponse.json(
        { message: "Không tìm thấy danh mục" },
        { status: 404 }
      );
    }

    // 2. Tạo mảng chứa ID của danh mục hiện tại và toàn bộ danh mục con
    // Ví dụ: Nếu chọn 'Thời trang nam' (ID 2), mảng sẽ gồm [2, 9, 10]
    const allCategoryIds = [
      category.id,
      ...category.children.map((child: any) => child.id),
    ];

    // 3. Truy vấn sản phẩm thuộc bất kỳ ID nào trong mảng trên
    const products = await prisma.product.findMany({
      where: {
        categoryId: { in: allCategoryIds },
        isActive: true,
      },
      include: {
        images: { take: 1 }, // Lấy ảnh để hiển thị
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({
      ...category,
      products,
    });
  } catch (error) {
    console.error("Category API Error:", error);
    return NextResponse.json({ message: "Lỗi hệ thống" }, { status: 500 });
  }
}
