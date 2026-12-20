"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const {
    items,
    totalPrice,
    totalCount,
    hydrated,
    setQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-neutral-500">
        Yuklanmoqda...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 px-4 py-32 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">
          Savatingiz bo'sh
        </h1>
        <Link
          href="/robo"
          className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-neutral-700"
        >
          Robotlarga o'tish
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-40 pt-24 md:pt-20">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-neutral-900">
          Savat ({totalCount})
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-sm text-neutral-500 hover:text-rose-500"
        >
          Tozalash
        </button>
      </div>

      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex gap-4 rounded-3xl border border-white/70 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.image}
              alt={item.name}
              className="h-24 w-24 shrink-0 rounded-2xl bg-neutral-100 object-cover"
            />

            <div className="flex flex-1 flex-col justify-between gap-2">
              <div className="flex items-start justify-between gap-2">
                <Link
                  href={item.href}
                  className="font-semibold text-neutral-900 hover:text-[#0071e3]"
                >
                  {item.name}
                </Link>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`${item.name} ni o'chirish`}
                  className="text-neutral-400 hover:text-rose-500"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity - 1)}
                    className="h-7 w-7 rounded-full bg-white text-neutral-700 hover:bg-neutral-200"
                    aria-label="Kamaytirish"
                  >
                    −
                  </button>
                  <span className="min-w-6 text-center text-sm font-medium">
                    {item.quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(item.id, item.quantity + 1)}
                    className="h-7 w-7 rounded-full bg-white text-neutral-700 hover:bg-neutral-200"
                    aria-label="Ko'paytirish"
                  >
                    +
                  </button>
                </div>
                <span className="font-bold text-neutral-900">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* Pastki qism: jami va to'lov */}
      <div className="fixed inset-x-3 bottom-24 mx-auto max-w-3xl rounded-3xl border border-white/70 bg-white/95 p-4 shadow-[0_12px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl md:bottom-6">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm text-neutral-600">Jami</span>
          <span className="text-lg font-bold text-neutral-900">
            {formatPrice(totalPrice)}
          </span>
        </div>
        <button
          type="button"
          className="w-full rounded-full bg-[#0071e3] py-3 text-sm font-medium text-white hover:bg-[#0066cc]"
        >
          Buyurtma berish
        </button>
      </div>
    </div>
  );
}
