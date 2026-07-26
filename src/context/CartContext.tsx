import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

export interface CartItem {
  id: string;
  name: string;
  pharmacyId: string;
  price: number;
  qty: number;
}

interface CartValue {
  items: CartItem[];
  count: number;
  addItem: (item: Omit<CartItem, "qty">, qty?: number) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  subtotal: number;
  discount: number;
  delivery: number;
  grandTotal: number;
}

const CartContext = createContext<CartValue | null>(null);

const seed: CartItem[] = [
  { id: "l1", name: "Paracetamol 650", pharmacyId: "ph-a", price: 40.5, qty: 2 },
  { id: "l10", name: "Vitamin C", pharmacyId: "ph-b", price: 120, qty: 1 },
];

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(seed);

  const value = useMemo<CartValue>(() => {
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const discount = subtotal > 150 ? 30 : 0;
    const delivery = items.length ? 41 : 0;
    return {
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      addItem: (item, qty = 1) =>
        setItems((prev) => {
          const found = prev.find((p) => p.id === item.id);
          if (found) return prev.map((p) => (p.id === item.id ? { ...p, qty: p.qty + qty } : p));
          return [...prev, { ...item, qty }];
        }),
      removeItem: (id) => setItems((prev) => prev.filter((p) => p.id !== id)),
      setQty: (id, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((p) => p.id !== id)
            : prev.map((p) => (p.id === id ? { ...p, qty } : p)),
        ),
      clear: () => setItems([]),
      subtotal: Math.round(subtotal),
      discount,
      delivery,
      grandTotal: Math.round(subtotal) - discount + delivery,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
