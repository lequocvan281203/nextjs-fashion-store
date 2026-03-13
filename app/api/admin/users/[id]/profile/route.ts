import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { name, phone, address } = await req.json();

  const user = await prisma.user.update({
    where: { id: Number(params.id) },
    data: {
      name,
      phone,
      address,
    },
  });

  return NextResponse.json(user);
}
