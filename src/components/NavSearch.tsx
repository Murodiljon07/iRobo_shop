"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { products } from "@/lib/products";
import { formatPrice } from "@/lib/format";

export default function NavSearch() {
  const router = useRouter();
  const rootRef = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false); // desktop: input fokusda
  const [mobileOpen, setMobileOpen] = useState(false); // mobil: tepadagi panel ochiq

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      )
      .slice(0, 5);
  }, [query]);

  const close = () => {
    setOpen(false);
    setMobileOpen(false);
  };

  const reset = () => {
    setQuery("");
    close();
  };

  // Tashqariga bosilganda yopiladi. Portal ichidagi mobil panel ham "ichki" hisoblanadi.
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (rootRef.current?.contains(target)) return;
      if (target.closest("[data-nav-search]")) return;
      close();
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  // Mobil panel ochiq bo'lsa sahifa scroll bo'lmasin
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // Enter bosilsa birinchi natijaga o'tiladi
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (results[0]) {
      router.push(results[0].href);
      reset();
    }
  };

  const showResults = query.trim().length > 0;

  return (
    <div ref={rootRef} className="relative md:mx-3 md:w-64 md:shrink-0">
      {/* Desktop: logo yonida doimiy qidiruv maydoni */}
      <form onSubmit={handleSubmit} className="hidden md:block" role="search">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Escape" && reset()}
          placeholder="Mahsulot qidirish..."
          aria-label="Mahsulot qidirish"
          className="w-full rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-900 outline-none transition focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20"
        />
      </form>

      {open && showResults && (
        <div className="absolute left-0 top-full mt-2 hidden w-80 rounded-3xl border border-white/70 bg-white p-2 shadow-[0_16px_48px_rgba(0,0,0,0.15)] md:block">
          <Results items={results} onPick={reset} />
        </div>
      )}

      {/* Mobil: lupa tugmasi */}
      <button
        type="button"
        onClick={() => setMobileOpen((v) => !v)}
        aria-label="Qidiruv"
        aria-expanded={mobileOpen}
        className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[11px] text-neutral-700 transition-colors hover:text-black md:hidden"
      >
        <SearchIcon />
        <span>Qidiruv</span>
      </button>

      {/* Mobil: ekranning eng tepasida ochiladigan panel */}
      {mobileOpen &&
        createPortal(
          <div
            data-nav-search
            className="fixed inset-x-3 top-[calc(env(safe-area-inset-top)+12px)] z-[200] rounded-3xl border border-white/70 bg-white/95 p-3 shadow-[0_16px_48px_rgba(0,0,0,0.15)] backdrop-blur-xl md:hidden"
          >
            <form
              onSubmit={handleSubmit}
              role="search"
              className="flex items-center gap-2"
            >
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Escape" && reset()}
                placeholder="Mahsulot qidirish..."
                aria-label="Mahsulot qidirish"
                className="w-full rounded-full border border-neutral-200 bg-white px-4 py-2.5 text-sm text-neutral-900 outline-none focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20"
              />
              <button
                type="button"
                onClick={reset}
                aria-label="Yopish"
                className="shrink-0 rounded-full px-3 py-2 text-sm text-neutral-500 hover:bg-neutral-100"
              >
                ✕
              </button>
            </form>

            {showResults && (
              <div className="mt-2 max-h-[70dvh] overflow-y-auto">
                <Results items={results} onPick={reset} />
              </div>
            )}
          </div>,
          document.body,
        )}
    </div>
  );
}

function Results({
  items,
  onPick,
}: {
  items: {
    id: string;
    name: string;
    price: number;
    image: string;
    href: string;
  }[];
  onPick: () => void;
}) {
  if (items.length === 0) {
    return (
      <p className="px-3 py-2 text-sm text-neutral-500">Hech narsa topilmadi</p>
    );
  }

  return (
    <ul className="flex flex-col gap-1">
      {items.map((p) => (
        <li key={p.id}>
          <Link
            href={p.href}
            onClick={onPick}
            className="flex items-center gap-3 rounded-2xl p-2 transition-colors hover:bg-neutral-100"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt=""
              className="h-10 w-10 shrink-0 rounded-xl bg-neutral-100 object-cover"
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-semibold text-neutral-900">
                {p.name}
              </span>
              <span className="text-xs text-neutral-500">
                {formatPrice(p.price)}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function SearchIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.5-3.5" />
    </svg>
  );
}
