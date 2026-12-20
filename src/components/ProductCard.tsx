"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { calcDiscount } from "@/lib/discount";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

const badgeStyles: Record<NonNullable<Product["badge"]>, string> = {
  Yangi: "bg-emerald-500 text-white",
  Chegirma: "bg-rose-500 text-white",
  Hit: "bg-[#0071e3] text-white",
};

export default function ProductCard({ product }: { product: Product }) {
  const { items, addItem, removeItem, setQuantity } = useCart();
  const discount = calcDiscount(product.oldPrice, product.price);

  // Shu mahsulot savatda bo'lsa, uning miqdorini olamiz
  const quantity = items.find((i) => i.id === product.id)?.quantity ?? 0;
  const inCart = quantity > 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/70 bg-white shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)]">
      {/* Rasm qismi: badge va chegirma yorlig'i shu yerda */}
      <Link
        href={product.href}
        className="relative block aspect-square overflow-hidden bg-neutral-100"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${badgeStyles[product.badge]}`}
          >
            {product.badge}
          </span>
        )}

        {discount !== null && (
          <span
            className="absolute right-2.5 top-2.5 flex flex-col items-center rounded-lg bg-rose-500/90 px-1.5 py-1 leading-none text-white shadow-md backdrop-blur-sm"
            aria-label={`${discount} foiz chegirma`}
          >
            <span className="text-[13px] font-bold">-{discount}%</span>
            <span className="mt-0.5 text-[8px] font-medium uppercase tracking-wider opacity-90">
              chegirma
            </span>
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4 md:p-5">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={product.href}
            className="text-base font-semibold text-neutral-900 hover:text-[#0071e3] md:text-lg"
          >
            {product.name}
          </Link>
          <span
            className="shrink-0 text-xs text-neutral-500"
            aria-label={`Reyting ${product.rating}`}
          >
            ★ {product.rating}
          </span>
        </div>

        <p className="line-clamp-2 text-sm text-neutral-600">
          {product.description}
        </p>

        <div className="mt-auto flex flex-col gap-3 pt-3">
          {/* Narx qatori: faqat narx va eski narx, foiz bu yerda takrorlanmaydi */}
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="text-lg font-bold text-neutral-900">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice !== undefined && discount !== null && (
              <span className="text-sm text-neutral-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {inCart ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => removeItem(product.id)}
                className="flex-1 rounded-full bg-rose-500 py-2.5 text-sm font-medium text-white transition-colors hover:bg-rose-600"
              >
                O‘chirish
              </button>

              <div className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity(product.id, quantity - 1)}
                  aria-label="Kamaytirish"
                  className="h-8 w-8 rounded-full bg-white text-neutral-700 hover:bg-neutral-200"
                >
                  −
                </button>
                <span
                  className="min-w-6 text-center text-sm font-semibold text-neutral-900"
                  aria-live="polite"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(product.id, quantity + 1)}
                  aria-label="Ko‘paytirish"
                  className="h-8 w-8 rounded-full bg-white text-neutral-700 hover:bg-neutral-200"
                >
                  +
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => addItem(product)}
              className="w-full rounded-full bg-neutral-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
            >
              Savatga qo‘shish
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
