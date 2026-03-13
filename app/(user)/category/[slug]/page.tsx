import QuickAddButton from "./QuickAddButton";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Eye } from "lucide-react";

async function getCategoryData(slug: string) {
  // Sử dụng biến môi trường hoặc URL đầy đủ cho Server Side Fetch
  const res = await fetch(`http://localhost:3000/api/category/${slug}`, {
    cache: "no-store",
  });
  if (!res.ok) return null;
  return res.json();
}

export default async function CategoryPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = await getCategoryData(params.slug);

  if (!data)
    return (
      <div className="text-white p-20 text-center">Danh mục không tồn tại</div>
    );

  const { products, name } = data;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 text-white min-h-screen">
      <h1 className="text-6xl font-black tracking-tighter uppercase italic mb-12">
        {name}
        <span className="text-blue-500">.</span>
      </h1>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {products.map((p: any) => (
            <div key={p.id} className="group flex flex-col">
              <div className="relative aspect-[3/4] bg-neutral-900 rounded-[2.5rem] overflow-hidden mb-6 border border-white/5 shadow-2xl">
                {p.images?.[0] ? (
                  <Image
                    src={p.images[0].url}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                ) : (
                  <div className="h-full flex items-center justify-center text-neutral-800 font-black italic">
                    NO IMAGE
                  </div>
                )}

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <Link
                    href={`/product/${p.slug}`}
                    className="p-4 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl"
                  >
                    <Eye size={22} />
                  </Link>
                  <QuickAddButton product={p} />
                </div>
              </div>

              <div className="px-2 space-y-1">
                <h3 className="text-neutral-400 group-hover:text-white font-bold uppercase text-sm truncate">
                  {p.name}
                </h3>
                <p className="text-2xl font-black">
                  {p.basePrice.toLocaleString()} ₫
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-40 text-center border border-dashed border-neutral-800 rounded-[3rem] bg-neutral-900/20">
          <ShoppingBag
            className="mx-auto text-neutral-800 mb-6 opacity-20"
            size={80}
          />
          <h3 className="text-xl font-bold uppercase italic text-neutral-500 mb-2">
            CHƯA CÓ SẢN PHẨM
          </h3>
          <p className="text-neutral-600 text-sm">
            Danh mục này hiện đang được cập nhật, vui lòng quay lại sau.
          </p>
        </div>
      )}
    </div>
  );
}
