// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(req: NextRequest) {
//   const role = req.cookies.get("user_role")?.value;

//   if (req.nextUrl.pathname.startsWith("/admin")) {
//     if (role !== "admin") {
//       return NextResponse.redirect(new URL("/login", req.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/admin/:path*"],
// };
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const role = req.cookies.get("user_role")?.value;
  const { pathname } = req.nextUrl;

  // 1. Chống truy cập trái phép vào trang /admin
  if (pathname.startsWith("/admin")) {
    // Chuyển về login nếu không có role hoặc role không phải admin (check cả viết hoa/thường)
    if (!role || role.toLowerCase() !== "admin") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // 2. Nếu đã là ADMIN, không cho quay lại các trang user như /login hoặc /register
  // Việc này giúp Admin luôn luôn ở trong giao diện quản trị
  if (role?.toLowerCase() === "admin") {
    if (pathname === "/login" || pathname === "/register" || pathname === "/") {
      return NextResponse.redirect(new URL("/admin", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  // Cấu hình matcher rộng hơn để kiểm soát cả trang chủ và login
  matcher: ["/admin/:path*", "/login", "/register", "/"],
};
