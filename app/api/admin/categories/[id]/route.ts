import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/* =========================
   GET: LẤY CHI TIẾT CATEGORY
========================= */
export async function GET(_: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);

  if (isNaN(id)) {
    return NextResponse.json(
      { message: "Invalid category id" },
      { status: 400 }
    );
  }

  const category = await prisma.category.findUnique({
    where: { id },
  });

  if (!category) {
    return NextResponse.json(
      { message: "Category not found" },
      { status: 404 }
    );
  }

  return NextResponse.json(category);
}

/* =========================
   PUT: UPDATE CATEGORY
========================= */
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { name, slug, parentId, isActive } = await req.json();

  const category = await prisma.category.update({
    where: { id: Number(params.id) },
    data: {
      name,
      slug,
      parentId: parentId ? Number(parentId) : null,
      isActive,
    },
  });

  return NextResponse.json(category);
}

/* =========================
   DELETE: DELETE CATEGORY
========================= */
export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const categoryId = Number(params.id);

  // ❌ Không cho xoá nếu còn category con
  const child = await prisma.category.findFirst({
    where: { parentId: categoryId },
  });

  if (child) {
    return NextResponse.json(
      { message: "Không thể xoá danh mục đang có danh mục con" },
      { status: 400 }
    );
  }

  // ❌ Không cho xoá nếu còn sản phẩm
  const product = await prisma.product.findFirst({
    where: { categoryId },
  });

  if (product) {
    return NextResponse.json(
      { message: "Không thể xoá danh mục đang có sản phẩm" },
      { status: 400 }
    );
  }

  // ✅ OK → xoá
  await prisma.category.delete({
    where: { id: categoryId },
  });

  return NextResponse.json({ success: true });
}
