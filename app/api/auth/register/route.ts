import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs"; // 🔥 Import thư viện mã hóa

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json();

    // 1. Kiểm tra đầu vào
    if (!email || !password) {
      return NextResponse.json({ message: "Thiếu thông tin" }, { status: 400 });
    }

    // 2. Kiểm tra email đã tồn tại hay chưa
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { message: "Email đã tồn tại" },
        { status: 409 }
      );
    }

    // 3. 🔥 MÃ HÓA MẬT KHẨU
    // genSalt(10) tạo chuỗi muối ngẫu nhiên để tăng cường bảo mật
    const salt = await bcrypt.genSalt(10);
    // hash() thực hiện mã hóa mật khẩu thô
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Tạo người dùng mới với mật khẩu đã mã hóa
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword, // Lưu chuỗi đã mã hóa vào DB
        name,
        role: "USER", // Để chữ in hoa để đồng bộ với các logic phân quyền khác
      },
    });

    return NextResponse.json({
      message: "Đăng ký thành công",
      user: {
        id: user.id,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json(
      { message: "Lỗi hệ thống khi đăng ký" },
      { status: 500 }
    );
  }
}
