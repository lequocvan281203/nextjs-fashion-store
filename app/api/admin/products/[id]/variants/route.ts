import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/* ======================
   GET VARIANTS
====================== */
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const variants = await prisma.productVariant.findMany({
    where: { productId: Number(params.id) },
    orderBy: [{ size: "asc" }, { color: "asc" }],
  });

  return NextResponse.json(variants);
}

/* ======================
   CREATE VARIANT
====================== */
export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { size, color, stock, price } = await req.json();

  if (!size || !color || stock == null) {
    return NextResponse.json(
      { message: "Thiếu size / color / stock" },
      { status: 400 }
    );
  }

  try {
    const variant = await prisma.productVariant.create({
      data: {
        productId: Number(params.id),
        size,
        color,
        stock: Number(stock),
        price: price ? Number(price) : null,
      },
    });

    return NextResponse.json(variant);
  } catch (e: any) {
    // ❗ unique(productId, size, color)
    return NextResponse.json(
      { message: "Variant đã tồn tại (size + màu)" },
      { status: 400 }
    );
  }
}
