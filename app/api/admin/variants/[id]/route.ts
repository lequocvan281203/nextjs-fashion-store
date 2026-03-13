import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/* ======================
   UPDATE VARIANT
====================== */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { stock, price, isActive } = await req.json();

  const variant = await prisma.productVariant.update({
    where: { id: Number(params.id) },
    data: {
      stock,
      price,
      isActive,
    },
  });

  return NextResponse.json(variant);
}

/* ======================
   DELETE VARIANT
====================== */
export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  // ❗ Không cho xoá nếu đã có order
  const used = await prisma.orderItem.findFirst({
    where: { variantId: Number(params.id) },
  });

  if (used) {
    return NextResponse.json(
      { message: "Variant đã được đặt hàng, không thể xoá" },
      { status: 400 }
    );
  }

  await prisma.productVariant.delete({
    where: { id: Number(params.id) },
  });

  return NextResponse.json({ success: true });
}
