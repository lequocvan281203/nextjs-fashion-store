import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // --- THÊM DÒNG NÀY ĐỂ LẤY MÃ CHUẨN ---
    const debugHash = await bcrypt.hash("123456", 10);
    console.log(">>> CHUỖI HASH CHUẨN CHO MÁY BẠN LÀ:", debugHash);

    // --- DEBUG 1: Kiểm tra dữ liệu đầu vào từ Form ---
    console.log(">>> Đăng nhập với Email:", email);
    console.log(">>> Mật khẩu nhập vào:", password);

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log("XXX LỖI: Không tìm thấy người dùng này trong Database");
      return NextResponse.json(
        { message: "Sai tài khoản hoặc mật khẩu" },
        { status: 401 }
      );
    }

    // --- DEBUG 2: Kiểm tra mật khẩu lấy từ Database ---
    console.log(">>> Mật khẩu mã hóa (Hash) trong DB:", user.password);

    // KIỂM TRA MẬT KHẨU
    const isPasswordMatch = await bcrypt.compare(password, user.password);

    // --- DEBUG 3: Kết quả so sánh của Bcrypt ---
    console.log(">>> Kết quả so sánh Bcrypt:", isPasswordMatch);

    if (!isPasswordMatch) {
      console.log("XXX LỖI: Mật khẩu không khớp với chuỗi Hash");
      return NextResponse.json(
        { message: "Sai tài khoản hoặc mật khẩu" },
        { status: 401 }
      );
    }

    // --- DEBUG 4: Kiểm tra Role để điều hướng ---
    console.log(">>> Quyền (Role) của người dùng:", user.role);

    const res = NextResponse.json({
      message: "Đăng nhập thành công",
      user: { id: user.id, email: user.email, role: user.role },
    });

    // Thiết lập Cookies
    res.cookies.set("user_role", user.role, {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    res.cookies.set("user_id", String(user.id), {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    res.cookies.set("user_email", user.email, {
      httpOnly: false,
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    console.log("=== ĐĂNG NHẬP THÀNH CÔNG ===");
    return res;
  } catch (error) {
    console.error("!!! Login API Error:", error);
    return NextResponse.json({ message: "Lỗi hệ thống" }, { status: 500 });
  }
}
