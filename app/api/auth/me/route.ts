import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function GET() {
  const cookieStore = await cookies();
  const userId = cookieStore.get("user_id")?.value;

  if (!userId) {
    return NextResponse.json({ loggedIn: false }, { status: 401 });
  }

  // Bạn có thể fetch thêm thông tin user từ database nếu cần
  return NextResponse.json({
    loggedIn: true,
    userId,
  });
}
