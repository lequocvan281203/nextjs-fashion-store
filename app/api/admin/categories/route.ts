import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// export async function GET() {
//   const categories = await prisma.category.findMany({
//     include: {
//       children: true,
//     },
//     orderBy: { id: "asc" },
//   });

//   return NextResponse.json(categories);
// }
export async function GET() {
  const categories = await prisma.category.findMany({
    orderBy: { id: "asc" },
    include: {
      _count: {
        select: {
          products: true, // 👈 tên relation trong Prisma
        },
      },
    },
  });

  // Chuẩn hoá dữ liệu trả về
  const result = categories.map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    parentId: c.parentId,
    isActive: c.isActive,
    productCount: c._count.products,
  }));

  return NextResponse.json(result);
}

export async function POST(req: Request) {
  try {
    const { name, slug, parentId } = await req.json();

    if (!name || !slug) {
      return NextResponse.json({ message: "Thiếu dữ liệu" }, { status: 400 });
    }

    const category = await prisma.category.create({
      data: {
        name,
        slug,
        parentId: parentId ? Number(parentId) : null,
      },
    });

    return NextResponse.json(category);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Lỗi server" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  const body = await req.json();

  const category = await prisma.category.update({
    where: { id: body.id },
    data: {
      name: body.name,
      slug: body.slug,
      parentId: body.parentId ?? null,
      isActive: body.isActive,
    },
  });

  return NextResponse.json(category);
}

export async function DELETE(req: Request) {
  const { id } = await req.json();

  await prisma.category.delete({
    where: { id },
  });

  return NextResponse.json({ success: true });
}

export async function PATCH(req: Request) {
  const { id, isActive } = await req.json();

  const category = await prisma.category.update({
    where: { id },
    data: { isActive },
  });

  return NextResponse.json(category);
}
