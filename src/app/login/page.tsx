"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import HappyRobot from "@/components/HappyRobot";

export default function LoginPage() {
  const router = useRouter();
  const { user, hydrated, sendCode, verifyCode } = useAuth();

  const [step, setStep] = useState<"phone" | "code">("phone");
  const [digits, setDigits] = useState(""); // 9 ta raqam, +998 dan keyin
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const phone = `+998${digits}`;

  // Allaqachon kirgan bo'lsa profilga o'tkazamiz
  useEffect(() => {
    if (hydrated && user) router.replace("/profile");
  }, [hydrated, user, router]);

  const handlePhone = async (e: FormEvent) => {
    e.preventDefault();
    if (digits.length !== 9) {
      setError("Telefon raqamni to‘liq kiriting (9 ta raqam)");
      return;
    }
    setError("");
    setLoading(true);
    await sendCode(phone);
    setLoading(false);
    setStep("code");
  };

  const handleCode = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const ok = await verifyCode(phone, code);
    setLoading(false);
    if (!ok) {
      setError("Kod noto‘g‘ri, qayta urinib ko‘ring");
      return;
    }
    router.replace("/profile");
  };

  const inputBase =
    "w-full rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-neutral-900 outline-none transition focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20";

  return (
    <main className="mx-auto flex w-full max-w-md flex-col items-center px-4 pb-32 pt-24 md:pb-16 md:pt-20">
      <HappyRobot />

      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
        Hisobga kirish
      </p>
      <h1 className="mt-2 text-center text-2xl font-bold text-neutral-900 md:text-3xl">
        {step === "phone" ? "Telefon raqamingiz" : "Tasdiqlash kodi"}
      </h1>
      <p className="mt-2 text-center text-sm text-neutral-600">
        {step === "phone"
          ? "Raqamingizga tasdiqlash kodi yuboramiz."
          : `${phone} raqamiga yuborilgan 4 xonali kodni kiriting.`}
      </p>

      <div className="mt-8 w-full rounded-3xl border border-white/70 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
        {step === "phone" ? (
          <form onSubmit={handlePhone} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2 text-sm font-medium text-neutral-700">
              Telefon raqam
              <div className="flex items-center gap-2">
                <span className="shrink-0 rounded-2xl bg-neutral-100 px-3 py-3 text-sm font-medium text-neutral-700">
                  +998
                </span>
                <input
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="90 123 45 67"
                  value={digits}
                  onChange={(e) =>
                    setDigits(e.target.value.replace(/\D/g, "").slice(0, 9))
                  }
                  className={inputBase}
                />
              </div>
            </label>

            {error && <p className="text-sm text-rose-500">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="rounded-full bg-neutral-900 py-3 text-sm font-medium text-white transition-colors hover:bg-neutral-700 disabled:opacity-60"
            >
              {loading ? "Yuborilmoqda..." : "Kod olish"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleCode} className="flex flex-col gap-4">
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="• • • •"
              value={code}
              onChange={(e) =>
                setCode(e.target.value.replace(/\D/g, "").slice(0, 4))
              }
              className={`${inputBase} text-center text-2xl font-bold tracking-[0.5em]`}
            />

            {error && <p className="text-sm text-rose-500">{error}</p>}

            <button
              type="submit"
              disabled={loading || code.length !== 4}
              className="rounded-full bg-[#0071e3] py-3 text-sm font-medium text-white transition-colors hover:bg-[#0066cc] disabled:opacity-60"
            >
              {loading ? "Tekshirilmoqda..." : "Kirish"}
            </button>

            <button
              type="button"
              onClick={() => {
                setStep("phone");
                setCode("");
                setError("");
              }}
              className="text-sm text-neutral-500 hover:text-neutral-900"
            >
              Raqamni o‘zgartirish
            </button>
          </form>
        )}
      </div>

      {process.env.NODE_ENV !== "production" && step === "code" && (
        <p className="mt-4 text-center text-xs text-neutral-500">
          Demo rejim: kod <span className="font-semibold">1234</span>
        </p>
      )}

      <Link
        href="/"
        className="mt-8 text-sm text-neutral-500 hover:text-[#0071e3]"
      >
        Bosh sahifaga qaytish
      </Link>
    </main>
  );
}
