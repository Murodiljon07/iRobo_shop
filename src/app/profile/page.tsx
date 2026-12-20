"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import HappyRobot from "@/components/HappyRobot";

function formatPhone(phone: string) {
  const d = phone.replace("+998", "");
  return `+998 ${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`.trim();
}

export default function ProfilePage() {
  const router = useRouter();
  const { user, hydrated, updateName, logout } = useAuth();
  const { totalCount } = useCart();

  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  // Kirmagan foydalanuvchini kirish sahifasiga yuboramiz
  useEffect(() => {
    if (hydrated && !user) router.replace("/login");
  }, [hydrated, user, router]);

  useEffect(() => {
    if (user) setName(user.name);
  }, [user]);

  if (!hydrated || !user) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-32 text-center text-neutral-500">
        Yuklanmoqda...
      </main>
    );
  }

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    updateName(name);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const initial = (user.name || "?").charAt(0).toUpperCase();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-32 pt-24 md:pb-16 md:pt-20">
      {/* Profil sarlavhasi */}
      <section className="flex items-center gap-5 rounded-3xl border border-white/70 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-neutral-100">
          {user.name ? (
            <span className="text-2xl font-bold text-neutral-900">
              {initial}
            </span>
          ) : (
            <HappyRobot size="sm" />
          )}
        </div>
        <div className="min-w-0">
          <p className="truncate text-lg font-bold text-neutral-900">
            {user.name || "Ism kiritilmagan"}
          </p>
          <p className="text-sm text-neutral-600">{formatPhone(user.phone)}</p>
        </div>
      </section>

      {/* Ism tahrirlash */}
      <section className="mt-6 rounded-3xl border border-white/70 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
        <h2 className="mb-4 font-semibold text-neutral-900">
          Shaxsiy ma‘lumotlar
        </h2>
        <form onSubmit={handleSave} className="flex flex-col gap-3 sm:flex-row">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ismingiz"
            maxLength={40}
            className="flex-1 rounded-2xl border border-neutral-200 px-4 py-2.5 outline-none transition focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20"
          />
          <button
            type="submit"
            className={`rounded-full px-6 py-2.5 text-sm font-medium text-white transition-colors ${
              saved ? "bg-emerald-500" : "bg-neutral-900 hover:bg-neutral-700"
            }`}
          >
            {saved ? "Saqlandi ✓" : "Saqlash"}
          </button>
        </form>
      </section>

      {/* Tezkor havolalar */}
      <section className="mt-6 grid gap-4 sm:grid-cols-3">
        <Link
          href="/cart"
          className="rounded-3xl border border-white/70 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5"
        >
          <p className="text-sm text-neutral-500">Savat</p>
          <p className="mt-1 font-semibold text-neutral-900">
            {totalCount} ta mahsulot
          </p>
        </Link>
        <div className="rounded-3xl border border-white/70 bg-white p-5 opacity-60 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
          <p className="text-sm text-neutral-500">Buyurtmalar</p>
          <p className="mt-1 font-semibold text-neutral-900">Tez orada</p>
        </div>
        <Link
          href="/support"
          className="rounded-3xl border border-white/70 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5"
        >
          <p className="text-sm text-neutral-500">Yordam</p>
          <p className="mt-1 font-semibold text-neutral-900">Savol-javoblar</p>
        </Link>
      </section>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-8 w-full rounded-full border border-rose-200 bg-white py-3 text-sm font-medium text-rose-500 transition-colors hover:bg-rose-50"
      >
        Hisobdan chiqish
      </button>
    </main>
  );
}
