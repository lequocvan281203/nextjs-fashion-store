import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import slugify from "slugify";

export async function GET() {
  const products = await prisma.product.findMany({
    include: {
      category: { select: { name: true } },
      variants: { select: { stock: true } },
      images: {
        take: 1, // 👈 chỉ lấy ảnh đầu
      },
    },
  });

  const result = products.map((p) => ({
    id: p.id,
    name: p.name,
    basePrice: p.basePrice,
    isActive: p.isActive,

    category: {
      name: p.category?.name ?? "-",
    },

    variantCount: p.variants.length,
    totalStock: p.variants.reduce((s, v) => s + v.stock, 0),

    image: p.images[0]?.url || null,
  }));

  return NextResponse.json(result);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, basePrice, categoryId, description, isActive } = body;

  if (!name || !basePrice || !categoryId) {
    return NextResponse.json({ message: "Thiếu dữ liệu" }, { status: 400 });
  }

  const slug = slugify(name, { lower: true });

  const existed = await prisma.product.findUnique({ where: { slug } });
  if (existed) {
    return NextResponse.json({ message: "Slug đã tồn tại" }, { status: 400 });
  }

  const product = await prisma.product.create({
    data: {
      name,
      slug,
      basePrice: Number(basePrice),
      categoryId: Number(categoryId),
      description,
      isActive,
    },
  });

  return NextResponse.json(product);
}
