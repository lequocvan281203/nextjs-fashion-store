"use client";

import { useState } from "react";
import { useCart } from "@/app/context/CartContext";
import { ShoppingBag, Check, AlertCircle } from "lucide-react";

type Variant = {
  id: number;
  size: string;
  color: string;
  stock: number;
};

export default function ProductVariants({
  variants,
  productName,
  basePrice,
}: {
  variants: Variant[];
  productName: string;
  basePrice: number;
}) {
  const [selected, setSelected] = useState<Variant | null>(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    if (!selected) {
      alert("Vui lòng chọn Size & Màu sắc");
      return;
    }

    // Khớp hoàn toàn với kiểu CartItem trong CartContext của bạn
    addToCart({
      variantId: selected.id,
      name: productName,
      size: selected.size,
      color: selected.color,
      price: basePrice,
      quantity,
    });

    alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
  };

  return (
    <div className="space-y-8 mt-6">
      {/* PHẦN CHỌN BIẾN THỂ */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-widest text-neutral-500 mb-4 flex items-center gap-2">
          Chọn phiên bản
        </h2>

        <div className="flex flex-wrap gap-3">
          {variants.map((v) => (
            <button
              key={v.id}
              disabled={v.stock === 0}
              onClick={() => {
                setSelected(v);
                setQuantity(1);
              }}
              className={`relative px-5 py-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center min-w-[110px] ${
                selected?.id === v.id
                  ? "border-blue-500 bg-blue-500/10 text-white"
                  : "border-white/10 bg-neutral-900 text-neutral-400 hover:border-white/30"
              } ${
                v.stock === 0
                  ? "opacity-30 cursor-not-allowed border-dashed"
                  : ""
              }`}
            >
              <span className="font-bold text-lg">{v.size}</span>
              <span className="text-[10px] uppercase tracking-tighter">
                {v.color}
              </span>

              {selected?.id === v.id && (
                <div className="absolute -top-2 -right-2 bg-blue-500 rounded-full p-1 shadow-lg">
                  <Check size={10} strokeWidth={4} />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* PHẦN SỐ LƯỢNG VÀ NÚT MUA */}
      {selected ? (
        <div className="bg-neutral-900/50 p-6 rounded-2xl border border-white/5 space-y-6 animate-in fade-in slide-in-from-top-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-neutral-400 font-medium">
              Tồn kho: <span className="text-white">{selected.stock}</span>
            </span>

            <div className="flex items-center bg-black border border-white/10 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 hover:bg-white/5 transition border-r border-white/10"
              >
                -
              </button>
              <span className="px-6 font-bold">{quantity}</span>
              <button
                onClick={() =>
                  setQuantity(Math.min(selected.stock, quantity + 1))
                }
                className="px-4 py-2 hover:bg-white/5 transition border-l border-white/10"
              >
                +
              </button>
            </div>
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-neutral-200 transition-all active:scale-95"
          >
            <ShoppingBag size={20} />
            THÊM VÀO GIỎ HÀNG
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2 text-neutral-500 text-sm italic">
          <AlertCircle size={16} /> Vui lòng chọn một phiên bản để xem tình
          trạng hàng
        </div>
      )}
    </div>
  );
}
