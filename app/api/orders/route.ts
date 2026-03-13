import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const body = await req.json();
  const { receiverName, phone, address, items, total } = body;

  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;

  if (!userId) {
    return NextResponse.json({ message: "Chưa đăng nhập" }, { status: 401 });
  }

  const order = await prisma.order.create({
    data: {
      userId: Number(userId), // 🔥 GẮN USER
      receiverName,
      phone,
      address,
      total,
      status: "Pending",
      paymentMethod: "COD",
      paymentStatus: "Pending",
      items: {
        create: items.map((item: any) => ({
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
        })),
      },
    },
  });

  return NextResponse.json(order);
}
