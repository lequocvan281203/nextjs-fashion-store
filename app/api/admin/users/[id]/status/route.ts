import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const { role } = await req.json();

  if (!["user", "admin", "blocked"].includes(role)) {
    return NextResponse.json({ message: "Invalid role" }, { status: 400 });
  }

  const user = await prisma.user.update({
    where: { id: Number(params.id) },
    data: { role },
  });

  return NextResponse.json(user);
}
