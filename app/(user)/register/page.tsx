"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, User, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import Link from "next/link";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: any) => {
    setIsLoading(true);
    setApiError("");

    try {
      // ĐƯỜNG DẪN ĐÃ SỬA: Khớp với cấu trúc app/api/auth/register/route.ts
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      });

      // Kiểm tra định dạng phản hồi từ server để tránh lỗi "Unexpected token <"
      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error(
          "Server không phản hồi đúng định dạng JSON. Vui lòng kiểm tra lại Route API (404 Not Found)."
        );
      }

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Đăng ký thất bại, vui lòng thử lại."
        );
      }

      // Thông báo thành công và chuyển hướng
      alert("Đăng ký tài khoản thành công!");
      router.push("/login");
    } catch (error: any) {
      setApiError(error.message);
      console.error("Register Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[90vh] px-4 relative py-10">
      {/* Hiệu ứng nền mờ tạo chiều sâu */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 bg-purple-600/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="w-full max-w-md bg-neutral-900/70 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 shadow-2xl z-10">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">
            Tạo tài khoản
          </h1>
          <p className="text-neutral-400">
            Gia nhập cộng đồng thời trang{" "}
            <span className="text-white font-medium">VVF Fashion</span>
          </p>
        </div>

        {apiError && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-xl text-center animate-in fade-in">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300 ml-1">
              Họ và tên
            </label>
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 group-focus-within:text-white transition-colors" />
              <input
                {...register("name", { required: "Vui lòng nhập họ tên" })}
                type="text"
                placeholder="Lê Quốc Văn"
                className="w-full bg-neutral-800/40 border border-white/5 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-white/20 transition-all text-white placeholder:text-neutral-600"
              />
            </div>
            {errors.name && (
              <p className="text-red-400 text-xs mt-1 ml-1">
                {errors.name.message as string}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300 ml-1">
              Email
            </label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 group-focus-within:text-white transition-colors" />
              <input
                {...register("email", {
                  required: "Vui lòng nhập email",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Email không hợp lệ",
                  },
                })}
                type="email"
                placeholder="vvv@gmail.com"
                className="w-full bg-neutral-800/40 border border-white/5 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-white/20 transition-all text-white placeholder:text-neutral-600"
              />
            </div>
            {errors.email && (
              <p className="text-red-400 text-xs mt-1 ml-1">
                {errors.email.message as string}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-neutral-300 ml-1">
              Mật khẩu
            </label>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-500 group-focus-within:text-white transition-colors" />
              <input
                {...register("password", {
                  required: "Vui lòng nhập mật khẩu",
                  minLength: { value: 6, message: "Mật khẩu phải từ 6 ký tự" },
                })}
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                className="w-full bg-neutral-800/40 border border-white/5 rounded-2xl px-12 py-3.5 focus:outline-none focus:border-white/20 transition-all text-white placeholder:text-neutral-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-400 text-xs mt-1 ml-1">
                {errors.password.message as string}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-white text-black font-bold py-4 rounded-2xl hover:bg-neutral-200 transition-all active:scale-[0.98] flex justify-center items-center gap-3 mt-4 disabled:opacity-50 shadow-xl shadow-white/5"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              "Đăng ký ngay"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-neutral-400 mt-8">
          Đã có tài khoản?{" "}
          <Link
            href="/login"
            className="text-white font-semibold underline underline-offset-8 hover:text-neutral-300 transition-all"
          >
            Đăng nhập ngay
          </Link>
        </p>
      </div>
    </div>
  );
}
