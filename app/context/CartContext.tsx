"use client";
import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";

type CartItem = {
  variantId: number;
  name: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  image?: string;
};

type CartContextType = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  clearCart: () => void; // 🔥 Thêm định nghĩa hàm xóa giỏ hàng
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    if (typeof window === "undefined") return [];
    const stored = localStorage.getItem("cart");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  // Hàm thêm/bớt số lượng sản phẩm
  const addToCart = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.variantId === item.variantId);
      if (existing) {
        const newQty = existing.quantity + item.quantity;
        if (newQty <= 0)
          return prev.filter((i) => i.variantId !== item.variantId);
        return prev.map((i) =>
          i.variantId === item.variantId ? { ...i, quantity: newQty } : i
        );
      }
      return [...prev, item];
    });
  };

  // 🔥 Hàm xóa toàn bộ giỏ hàng (Dùng sau khi thanh toán thành công)
  const clearCart = () => {
    setItems([]); // Làm trống mảng items trong state
    localStorage.removeItem("cart"); // Xóa dữ liệu cũ trong localStorage
  };

  return (
    <CartContext.Provider value={{ items, addToCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
