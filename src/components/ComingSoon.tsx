import Link from "next/link";

type ComingSoonProps = {
  title?: string;
  description?: string;
};

export default function ComingSoon({
  title = "Tez orada qo‘shiladi",
  description = "Bu bo‘lim hozir ishlab chiqilmoqda. Robotimiz uni tayyorlashda, tez orada sizni kutib oladi.",
}: ComingSoonProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-32 pt-24 text-center md:pb-16">
      <style>{`
        @keyframes cs-progress {
          0% { width: 8%; }
          50% { width: 72%; }
          100% { width: 92%; }
        }
        @keyframes cs-spark {
          0%, 100% { opacity: 0.2; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(-4px); }
        }
        @keyframes cs-wrench {
          0%, 100% { transform: rotate(-15deg); }
          50% { transform: rotate(15deg); }
        }
        .cs-progress { animation: cs-progress 3s ease-in-out infinite alternate; }
        .cs-spark { animation: cs-spark 1.2s ease-in-out infinite; }
        .cs-wrench { transform-origin: 50% 80%; animation: cs-wrench 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .cs-progress, .cs-spark, .cs-wrench { animation: none; }
        }
      `}</style>

      {/* Robot: kichik tebranish, ustida uchqunlar */}
      <div className="relative mb-8 flex h-40 w-40 items-center justify-center">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden
        >
          {/* Antenna */}
          <line
            x1="60"
            y1="8"
            x2="60"
            y2="22"
            stroke="#737373"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="60" cy="8" r="4" fill="#0071e3" />

          {/* Bosh */}
          <rect
            x="30"
            y="22"
            width="60"
            height="44"
            rx="14"
            fill="#ffffff"
            stroke="#d4d4d4"
            strokeWidth="2"
          />
          <rect x="38" y="32" width="44" height="20" rx="8" fill="#171717" />
          {/* Ko'zlar: "tez orada" uchun kutish ko'rinishi */}
          <rect x="45" y="39" width="8" height="5" rx="2" fill="#38bdf8" />
          <rect x="67" y="39" width="8" height="5" rx="2" fill="#38bdf8" />

          {/* Tana */}
          <rect x="36" y="70" width="48" height="28" rx="6" fill="#0071e3" />
          <circle cx="60" cy="84" r="4" fill="#ffffff" opacity="0.9" />

          {/* Qo'llar */}
          <rect x="20" y="74" width="10" height="20" rx="5" fill="#d4d4d4" />
          <rect x="90" y="74" width="10" height="20" rx="5" fill="#d4d4d4" />

          {/* Oyoqlar */}
          <rect x="42" y="100" width="12" height="10" rx="3" fill="#171717" />
          <rect x="66" y="100" width="12" height="10" rx="3" fill="#171717" />
        </svg>

        {/* Uchqunlar */}
        <span className="cs-spark absolute left-4 top-6 h-2 w-2 rounded-full bg-amber-400" />
        <span className="cs-spark absolute right-5 top-10 h-1.5 w-1.5 rounded-full bg-sky-400 [animation-delay:300ms]" />
        <span className="cs-spark absolute right-8 bottom-8 h-2 w-2 rounded-full bg-emerald-400 [animation-delay:600ms]" />
      </div>

      <p className="text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
        Tez kunda
      </p>

      <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
        {title}
      </h1>

      <p className="mt-3 max-w-md text-neutral-600">{description}</p>

      {/* Jarayon chizig'i */}
      <div className="mt-8 w-full max-w-xs">
        <div className="h-2 w-full overflow-hidden rounded-full bg-neutral-200">
          <div className="cs-progress h-full rounded-full bg-[#0071e3]" />
        </div>
        <p className="mt-2 text-xs text-neutral-500">
          Ishlab chiqish davom etmoqda...
        </p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Bosh sahifaga qaytish
        </Link>
        <Link
          href="/robo"
          className="rounded-full bg-neutral-100 px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200"
        >
          Robotlarni ko‘rish
        </Link>
      </div>
    </main>
  );
}
