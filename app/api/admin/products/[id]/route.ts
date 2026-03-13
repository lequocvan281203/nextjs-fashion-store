import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/* ===== GET PRODUCT ===== */
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({
    where: { id: Number(params.id) },
  });

  if (!product) {
    return NextResponse.json(
      { message: "Không tìm thấy sản phẩm" },
      { status: 404 }
    );
  }

  return NextResponse.json(product);
}

/* ===== UPDATE PRODUCT ===== */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { name, basePrice, categoryId, description, isActive } =
    await req.json();

  const product = await prisma.product.update({
    where: { id: Number(params.id) },
    data: {
      name,
      basePrice: Number(basePrice),
      categoryId: Number(categoryId),
      description,
      isActive,
    },
  });

  return NextResponse.json(product);
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const productId = Number(params.id);

  if (isNaN(productId)) {
    return NextResponse.json({ message: "ID không hợp lệ" }, { status: 400 });
  }

  /* ❌ Check đã có order chưa */
  const orderItem = await prisma.orderItem.findFirst({
    where: {
      variant: {
        productId,
      },
    },
  });

  if (orderItem) {
    return NextResponse.json(
      { message: "Không thể xóa sản phẩm đã có đơn hàng" },
      { status: 400 }
    );
  }

  /* ✅ Xóa theo thứ tự an toàn */
  await prisma.productImage.deleteMany({
    where: { productId },
  });

  await prisma.productVariant.deleteMany({
    where: { productId },
  });

  await prisma.product.delete({
    where: { id: productId },
  });

  return NextResponse.json({ success: true });
}
