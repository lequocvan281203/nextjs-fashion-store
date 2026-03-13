// app/api/user/orders/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  try {
    const cookieStore = await cookies();
    const userId = cookieStore.get("user_id")?.value;

    if (!userId) {
      return NextResponse.json({ message: "Chưa đăng nhập" }, { status: 401 });
    }

    const { receiverName, phone, address, items, total } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ message: "Giỏ hàng trống" }, { status: 400 });
    }

    const order = await prisma.order.create({
      data: {
        userId: Number(userId),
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
  } catch (error) {
    console.error("CREATE ORDER ERROR:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}

export async function GET() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;

  if (!userId) {
    return NextResponse.json([], { status: 200 });
  }

  const orders = await prisma.order.findMany({
    where: { userId: Number(userId) },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(orders);
}
