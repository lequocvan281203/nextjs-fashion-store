import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";

async function searchProducts(query: string) {
  const res = await fetch(
    `http://localhost:3000/api/products/search?q=${query}`,
    {
      cache: "no-store",
    }
  );
  if (!res.ok) return [];
  return res.json();
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { q: string };
}) {
  const query = searchParams.q || "";
  const products = await searchProducts(query);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 text-white">
      <h1 className="text-4xl font-black italic uppercase mb-2">
        Kết quả tìm kiếm<span className="text-blue-500">.</span>
      </h1>
      <p className="text-neutral-500 mb-12">
        Tìm thấy {products.length} sản phẩm cho từ khóa "{query}"
      </p>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((p: any) => (
            <Link key={p.id} href={`/product/${p.slug}`} className="group">
              <div className="relative aspect-[3/4] bg-neutral-900 rounded-[2rem] overflow-hidden mb-4 border border-white/5 transition-all group-hover:border-blue-500/30">
                <Image
                  src={p.images?.[0]?.url || "/placeholder.png"}
                  alt={p.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="font-bold uppercase text-sm text-neutral-400 group-hover:text-white transition-colors">
                {p.name}
              </h3>
              <p className="text-xl font-black mt-1">
                {p.basePrice.toLocaleString()} ₫
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center border border-dashed border-neutral-800 rounded-[3rem]">
          <ShoppingBag className="mx-auto text-neutral-800 mb-4" size={64} />
          <p className="text-neutral-500 italic">
            Không tìm thấy sản phẩm nào phù hợp.
          </p>
        </div>
      )}
    </div>
  );
}
