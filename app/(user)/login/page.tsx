"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  Loader2,
  UserPlus,
  AlertCircle,
} from "lucide-react";
import { useForm } from "react-hook-form";
import Link from "next/link";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    setApiError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        // Xử lý lỗi 401: Sai mật khẩu hoặc tài khoản chưa mã hóa
        throw new Error(
          result.message || "Email hoặc mật khẩu không chính xác"
        );
      }

      // CHUẨN HÓA ROLE: Đảm bảo so sánh chính xác dù DB lưu 'admin' hay 'ADMIN'
      const userRole = (result.user?.role || result.role || "").toUpperCase();

      if (userRole === "ADMIN") {
        // Điều hướng trực tiếp đến trang quản trị hệ thống
        window.location.href = "/admin";
      } else {
        // Điều hướng về trang chủ cho khách hàng thường
        router.push("/");
        router.refresh();
      }
    } catch (error: any) {
      setApiError(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh] px-4 relative bg-neutral-950">
      {/* Hiệu ứng nền Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-96 bg-blue-600/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="w-full max-w-md bg-neutral-900/60 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-8 md:p-10 shadow-2xl z-10 text-white">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black mb-2 text-white italic uppercase tracking-tighter">
            Đăng nhập
          </h1>
          <p className="text-neutral-500 text-sm font-medium">
            Chào mừng bạn quay lại VVF Fashion
          </p>
        </div>

        {/* Hiển thị thông báo lỗi từ API */}
        {apiError && (
          <div className="mb-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold rounded-2xl text-center flex items-center justify-center gap-2 animate-in fade-in zoom-in duration-300">
            <AlertCircle size={16} />
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Trường Email */}
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500 ml-2">
              Email tài khoản
            </label>
            <div className="relative group">
              <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 group-focus-within:text-blue-500 transition-colors" />
              <input
                {...register("email", {
                  required: "Vui lòng nhập email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email không hợp lệ",
                  },
                })}
                type="email"
                placeholder="admin@vvf.com"
                className="w-full bg-neutral-800/40 border border-white/5 rounded-2xl px-14 py-4 focus:outline-none focus:border-blue-500/50 transition-all text-white text-sm placeholder:text-neutral-700"
              />
            </div>
            {errors.email && (
              <p className="text-[10px] text-red-500 font-bold ml-2">
                {errors.email.message as string}
              </p>
            )}
          </div>

          {/* Trường Mật khẩu */}
          <div className="space-y-2">
            <div className="flex justify-between items-center px-2">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-neutral-500">
                Mật khẩu
              </label>
              <button
                type="button"
                className="text-[10px] font-bold uppercase text-neutral-600 hover:text-white transition-colors"
              >
                Quên mật khẩu?
              </button>
            </div>
            <div className="relative group">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 group-focus-within:text-blue-500 transition-colors" />
              <input
                {...register("password", {
                  required: "Vui lòng nhập mật khẩu",
                })}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-neutral-800/40 border border-white/5 rounded-2xl px-14 py-4 focus:outline-none focus:border-blue-500/50 transition-all text-white text-sm placeholder:text-neutral-700"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-[10px] text-red-500 font-bold ml-2">
                {errors.password.message as string}
              </p>
            )}
          </div>

          <div className="space-y-4 pt-4">
            {/* Nút Đăng nhập chính */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-white text-black font-black uppercase tracking-widest py-4 rounded-2xl hover:bg-blue-600 hover:text-white transition-all flex justify-center items-center gap-3 disabled:opacity-50 active:scale-[0.98] shadow-2xl shadow-white/5"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                "Xác nhận đăng nhập"
              )}
            </button>

            {/* Phân cách */}
            <div className="relative flex items-center py-2">
              <div className="flex-grow border-t border-white/5"></div>
              <span className="flex-shrink mx-4 text-[9px] font-black uppercase tracking-[0.3em] text-neutral-700">
                Hoặc tiếp tục với
              </span>
              <div className="flex-grow border-t border-white/5"></div>
            </div>

            {/* Link Đăng ký */}
            <Link
              href="/register"
              className="w-full bg-neutral-800/30 text-neutral-400 font-bold uppercase tracking-widest py-4 rounded-2xl border border-white/5 hover:bg-neutral-800 hover:text-white transition-all flex justify-center items-center gap-3 active:scale-[0.98]"
            >
              <UserPlus size={18} />
              Tạo tài khoản mới
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
