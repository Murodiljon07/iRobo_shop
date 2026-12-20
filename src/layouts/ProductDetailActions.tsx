"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/products";

export default function ProductDetailActions({
  product,
}: {
  product: Product;
}) {
  const { items, addItem, removeItem, setQuantity } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const quantity = items.find((i) => i.id === product.id)?.quantity ?? 0;
  const inCart = quantity > 0;

  const handleAdd = () => {
    addItem(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  if (!inCart) {
    return (
      <button
        type="button"
        onClick={handleAdd}
        className={`w-full rounded-full py-3.5 text-sm font-medium text-white transition-colors ${
          justAdded ? "bg-emerald-500" : "bg-neutral-900 hover:bg-neutral-700"
        }`}
      >
        {justAdded ? "Savatga qo‘shildi ✓" : "Savatga qo‘shish"}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
        <button
          type="button"
          onClick={() => {
            if (quantity > 1) setQuantity(product.id, quantity - 1);
          }}
          disabled={quantity <= 1}
          aria-label="Kamaytirish"
          className="h-9 w-9 rounded-full bg-white text-neutral-700 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40"
        >
          −
        </button>
        <span
          className="min-w-8 text-center text-sm font-semibold"
          aria-live="polite"
        >
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => setQuantity(product.id, quantity + 1)}
          aria-label="Ko‘paytirish"
          className="h-9 w-9 rounded-full bg-white text-neutral-700 transition-colors hover:bg-neutral-200"
        >
          +
        </button>
      </div>

      <button
        type="button"
        onClick={() => removeItem(product.id)}
        className="flex-1 rounded-full bg-rose-500 py-3 text-sm font-medium text-white transition-colors hover:bg-rose-600"
      >
        Savatdan o‘chirish
      </button>
    </div>
  );
}
