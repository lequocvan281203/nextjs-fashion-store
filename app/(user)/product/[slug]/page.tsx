import { headers } from "next/headers";
import ProductVariants from "./ProductVariants";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, ShieldCheck, Truck, Star } from "lucide-react";

async function getProduct(slug: string) {
  const headersList = await headers();
  const host = headersList.get("host");

  try {
    const res = await fetch(`http://${host}/api/product/${slug}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    return null;
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) return notFound();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Đường dẫn Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-neutral-500 mb-8 uppercase tracking-widest">
        <a href="/" className="hover:text-white transition">
          VVF Store
        </a>
        <ChevronRight size={14} />
        <span className="text-neutral-300">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* CỘT TRÁI: ALBUM ẢNH */}
        <div className="space-y-4">
          <div className="relative aspect-[3/4] bg-neutral-900 rounded-3xl overflow-hidden border border-white/5">
            <Image
              src={product.images?.[0]?.url || "/placeholder.png"}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
          {/* Danh sách ảnh nhỏ (thumbnails) */}
          <div className="grid grid-cols-4 gap-4">
            {product.images?.map((img: any, idx: number) => (
              <div
                key={idx}
                className="relative aspect-square rounded-xl overflow-hidden border border-white/10 opacity-60 hover:opacity-100 transition cursor-pointer"
              >
                <Image
                  src={img.url}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CỘT PHẢI: THÔNG TIN CHI TIẾT */}
        <div className="flex flex-col">
          <div className="mb-8 pb-8 border-b border-white/5">
            <h1 className="text-5xl font-black tracking-tighter mb-4 uppercase leading-none">
              {product.name}
            </h1>
            <div className="flex items-center gap-6">
              <span className="text-3xl font-bold text-blue-500">
                {product.basePrice.toLocaleString()}{" "}
                <span className="text-sm underline underline-offset-4 text-neutral-500 font-normal">
                  đ
                </span>
              </span>
              <div className="flex items-center gap-1 text-yellow-500 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                <Star size={14} fill="currentColor" />
                <span className="text-xs font-bold text-white uppercase tracking-tighter">
                  New Edition
                </span>
              </div>
            </div>
          </div>

          <div className="text-neutral-400 leading-relaxed mb-8 text-sm md:text-base">
            {product.description ||
              "Sản phẩm thời trang thiết kế độc quyền từ VVF, sử dụng chất liệu vải cao cấp mang lại sự thoải mái tối đa cho người mặc."}
          </div>

          {/* COMPONENT CHỌN SIZE/MÀU & THÊM GIỎ HÀNG */}
          <ProductVariants
            variants={product.variants}
            productName={product.name}
            basePrice={product.basePrice}
          />

          {/* THÔNG TIN CHÍNH SÁCH */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12 pt-8 border-t border-white/5">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <Truck size={24} className="text-blue-500" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">
                  Giao nhanh
                </p>
                <p className="text-[10px] text-neutral-500">
                  Toàn quốc từ 2-4 ngày
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <ShieldCheck size={24} className="text-green-500" />
              <div>
                <p className="text-xs font-bold text-white uppercase tracking-wider">
                  Chính hãng
                </p>
                <p className="text-[10px] text-neutral-500">
                  Bảo hành 12 tháng
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
