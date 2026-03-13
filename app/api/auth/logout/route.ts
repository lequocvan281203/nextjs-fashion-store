import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ message: "Đăng xuất thành công" });

  // Xóa sạch các cookie quan trọng bằng cách đặt maxAge = 0
  response.cookies.set("user_role", "", { path: "/", maxAge: 0 });
  response.cookies.set("user_id", "", { path: "/", maxAge: 0 });
  response.cookies.set("token", "", { path: "/", maxAge: 0 });

  return response;
}
