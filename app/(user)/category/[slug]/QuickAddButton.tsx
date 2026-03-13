"use client";

import { ShoppingCart } from "lucide-react";
import { useCart } from "@/app/context/CartContext";

export default function QuickAddButton({ product }: { product: any }) {
  const { addToCart } = useCart();

  const handleQuickAdd = () => {
    if (!product.variants || product.variants.length === 0) {
      alert("Sản phẩm hiện đã hết hàng!");
      return;
    }

    const v = product.variants[0];
    addToCart({
      variantId: v.id,
      name: product.name,
      size: v.size,
      color: v.color,
      price: product.basePrice,
      quantity: 1,
      image: product.images[0]?.url || "",
    });
    alert(`Đã thêm ${product.name} vào giỏ hàng!`);
  };

  return (
    <button
      onClick={handleQuickAdd}
      className="p-4 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-xl active:scale-90"
      title="Mua nhanh"
    >
      <ShoppingCart size={22} />
    </button>
  );
}
