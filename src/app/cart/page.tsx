"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import HappyRobot from "@/components/HappyRobot";
import CartReceipt from "@/components/CartReceipt";
import CartCheckoutBar from "@/components/CartCheckoutBar";
import ConfirmDialog from "@/components/ConfirmDialog";

type Pending =
  | { kind: "clear" }
  | { kind: "remove"; id: string; name: string }
  | null;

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

  // Tasdiq so'raladigan amal: savatni tozalash yoki bitta mahsulotni o'chirish
  const [pending, setPending] = useState<Pending>(null);

  const handleConfirm = () => {
    if (!pending) return;
    if (pending.kind === "clear") clearCart();
    else removeItem(pending.id);
    setPending(null);
  };

  const pageStyles = (
    <style>{`
      @keyframes cp-roam {
        0%, 100% { transform: translateX(-40px); }
        50% { transform: translateX(40px); }
      }
      @keyframes cp-belt {
        to { background-position: 32px 0; }
      }
      .cp-roam { animation: cp-roam 6s ease-in-out infinite; }
      .cp-belt {
        background-image: repeating-linear-gradient(90deg, #e5e5e5 0 16px, transparent 16px 32px);
        animation: cp-belt 1.2s linear infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .cp-roam, .cp-belt { animation: none; }
      }
    `}</style>
  );

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-32 text-center text-neutral-500">
        Yuklanmoqda...
      </div>
    );
  }

  // Bo'sh savat
  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 px-4 pb-32 pt-28 text-center md:pt-24">
        {pageStyles}

        <div className="relative h-40 w-full max-w-sm overflow-hidden">
          <div className="cp-belt absolute inset-x-0 bottom-4 h-1.5 rounded-full" />
          <div className="cp-roam absolute bottom-6 left-1/2 -ml-12">
            <HappyRobot />
          </div>
        </div>

        <p className="text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
          Savat
        </p>
        <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">
          Savatingiz bo‘sh
        </h1>
        <p className="max-w-sm text-neutral-600">
          Robotimiz savatni tekshirdi, lekin hozircha bu yerda hech narsa yo‘q.
        </p>

        <Link
          href="/robo"
          className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Robotlarga o‘tish
        </Link>
      </div>
    );
  }

  const confirmTitle =
    pending?.kind === "clear"
      ? "Savatni tozalaysizmi?"
      : pending?.kind === "remove"
        ? `“${pending.name}” o‘chirilsinmi?`
        : "";

  const confirmDescription =
    pending?.kind === "clear"
      ? "Savatdagi barcha mahsulotlar o‘chiriladi. Bu amalni qaytarib bo‘lmaydi."
      : "Bu mahsulot savatdan butunlay o‘chiriladi.";

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-56 pt-24 md:pb-44 md:pt-20">
      {pageStyles}

      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <HappyRobot size="sm" />
          <h1 className="text-2xl font-bold text-neutral-900">
            Savat <span className="text-[#0071e3]">({totalCount})</span>
          </h1>
        </div>

        <button
          type="button"
          onClick={() => setPending({ kind: "clear" })}
          aria-label="Savatni tozalash"
          title="Savatni tozalash"
          className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-rose-50 hover:text-rose-500"
        >
          <TrashIcon />
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-[1fr_320px] md:items-start">
        {/* Chap: mahsulotlar ro'yxati */}
        <ul className="flex flex-col gap-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 rounded-3xl border border-white/70 bg-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition-shadow hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)]"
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
                    onClick={() =>
                      setPending({
                        kind: "remove",
                        id: item.id,
                        name: item.name,
                      })
                    }
                    aria-label={`${item.name} ni o‘chirish`}
                    title="O‘chirish"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-rose-50 hover:text-rose-500"
                  >
                    <TrashIcon size={16} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 rounded-full bg-neutral-100 p-1">
                    <button
                      type="button"
                      onClick={() => {
                        if (item.quantity > 1)
                          setQuantity(item.id, item.quantity - 1);
                      }}
                      disabled={item.quantity <= 1}
                      aria-label="Kamaytirish"
                      className="h-7 w-7 rounded-full bg-white text-neutral-700 transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-white"
                    >
                      −
                    </button>
                    <span
                      className="min-w-6 text-center text-sm font-medium"
                      aria-live="polite"
                    >
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(item.id, item.quantity + 1)}
                      aria-label="Ko‘paytirish"
                      className="h-7 w-7 rounded-full bg-white text-neutral-700 transition-colors hover:bg-neutral-200"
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

        {/* O'ng: chek. Katta ekranda sticky bo'lib, scroll bilan birga harakatlanadi */}
        <aside className="md:sticky md:top-24">
          <CartReceipt
            items={items}
            totalPrice={totalPrice}
            totalCount={totalCount}
          />
        </aside>
      </div>

      <CartCheckoutBar totalPrice={totalPrice} totalCount={totalCount} />

      <ConfirmDialog
        open={pending !== null}
        title={confirmTitle}
        description={confirmDescription}
        confirmLabel={
          pending?.kind === "clear" ? "Ha, tozalash" : "Ha, o‘chirish"
        }
        cancelLabel="Bekor qilish"
        onConfirm={handleConfirm}
        onCancel={() => setPending(null)}
      />
    </div>
  );
}

function TrashIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M6 6l1 14h10l1-14" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}
