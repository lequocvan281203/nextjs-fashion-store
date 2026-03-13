import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import path from "path";
import fs from "fs";

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const formData = await req.formData();
  const file = formData.get("file") as File;

  if (!file) {
    return NextResponse.json({ message: "No file" }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const uploadDir = path.join(process.cwd(), "public/uploads");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  const fileName = `${Date.now()}-${file.name}`;
  const filePath = path.join(uploadDir, fileName);

  fs.writeFileSync(filePath, buffer);

  const image = await prisma.productImage.create({
    data: {
      url: `/uploads/${fileName}`,
      productId: Number(params.id),
    },
  });

  return NextResponse.json(image);
}

export async function GET(_: Request, { params }: { params: { id: string } }) {
  const images = await prisma.productImage.findMany({
    where: { productId: Number(params.id) },
    orderBy: { id: "desc" },
  });

  return NextResponse.json(images);
}
