import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import fs from "fs";
import path from "path";

export async function DELETE(
  _: Request,
  { params }: { params: { imageId: string } }
) {
  const image = await prisma.productImage.findUnique({
    where: { id: Number(params.imageId) },
  });

  if (!image) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const filePath = path.join(process.cwd(), "public", image.url);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }

  await prisma.productImage.delete({
    where: { id: image.id },
  });

  return NextResponse.json({ success: true });
}
