import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-32 pt-24 text-center md:pb-16">
      <style>{`
        @keyframes robot-roam {
          0%, 100% { transform: translateX(-60px); }
          50% { transform: translateX(60px); }
        }
        @keyframes robot-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes eyes-scan {
          0%, 100% { transform: translateX(-3px); }
          25% { transform: translateX(3px); }
          50% { transform: translateX(0); }
          75% { transform: translateX(-2px); }
        }
        @keyframes antenna-blink {
          0%, 100% { fill: #ef4444; opacity: 1; }
          50% { fill: #fca5a5; opacity: 0.4; }
        }
        @keyframes wheel-spin {
          to { transform: rotate(360deg); }
        }
        @keyframes blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes grid-move {
          to { background-position: 40px 0; }
        }
        .r-roam { animation: robot-roam 6s ease-in-out infinite; }
        .r-bob { animation: robot-bob 1.6s ease-in-out infinite; }
        .r-eyes { animation: eyes-scan 4s ease-in-out infinite; }
        .r-antenna { animation: antenna-blink 1.2s steps(2, start) infinite; }
        .r-wheel { transform-box: fill-box; transform-origin: center; animation: wheel-spin 1s linear infinite; }
        .r-lid { transform-box: fill-box; transform-origin: center; animation: blink 4s infinite; }
        .r-grid { animation: grid-move 2s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .r-roam, .r-bob, .r-eyes, .r-antenna, .r-wheel, .r-lid, .r-grid { animation: none; }
        }
      `}</style>

      {/* Fon: harakatlanuvchi setka (robot laboratoriya yo'li) */}
      <div
        aria-hidden
        className="r-grid pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <p className="relative text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
        Xato 404
      </p>

      {/* Robot va yo'l */}
      <div className="relative mt-6 h-40 w-full max-w-md">
        <div className="r-roam absolute bottom-6 left-1/2 -ml-12">
          <svg
            width="96"
            height="112"
            viewBox="0 0 96 112"
            fill="none"
            aria-hidden
            className="r-bob"
          >
            {/* Antenna */}
            <line
              x1="48"
              y1="4"
              x2="48"
              y2="18"
              stroke="#737373"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="48" cy="4" r="4" className="r-antenna" fill="#ef4444" />

            {/* Bosh */}
            <rect
              x="18"
              y="18"
              width="60"
              height="44"
              rx="14"
              fill="#ffffff"
              stroke="#d4d4d4"
              strokeWidth="2"
            />

            {/* Ko'zlar oynasi */}
            <rect x="26" y="28" width="44" height="22" rx="8" fill="#171717" />

            {/* Ko'zlar (skanerlash + miltillash) */}
            <g className="r-eyes">
              <g className="r-lid">
                <circle cx="38" cy="39" r="5" fill="#38bdf8" />
                <circle cx="58" cy="39" r="5" fill="#38bdf8" />
              </g>
            </g>

            {/* Og'iz chizig'i: xatolikni bildiradi */}
            <path
              d="M38 54 Q48 50 58 54"
              stroke="#171717"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Tana */}
            <rect x="24" y="66" width="48" height="26" rx="6" fill="#0071e3" />
            <circle cx="48" cy="79" r="4" fill="#ffffff" opacity="0.9" />

            {/* Qo'llar */}
            <rect x="8" y="68" width="10" height="20" rx="5" fill="#d4d4d4" />
            <rect x="78" y="68" width="10" height="20" rx="5" fill="#d4d4d4" />

            {/* G'ildiraklar */}
            <g>
              <circle cx="32" cy="100" r="10" fill="#171717" />
              <g className="r-wheel">
                <line
                  x1="32"
                  y1="93"
                  x2="32"
                  y2="107"
                  stroke="#737373"
                  strokeWidth="2"
                />
                <line
                  x1="25"
                  y1="100"
                  x2="39"
                  y2="100"
                  stroke="#737373"
                  strokeWidth="2"
                />
              </g>
            </g>
            <g>
              <circle cx="64" cy="100" r="10" fill="#171717" />
              <g className="r-wheel">
                <line
                  x1="64"
                  y1="93"
                  x2="64"
                  y2="107"
                  stroke="#737373"
                  strokeWidth="2"
                />
                <line
                  x1="57"
                  y1="100"
                  x2="71"
                  y2="100"
                  stroke="#737373"
                  strokeWidth="2"
                />
              </g>
            </g>
          </svg>
        </div>

        {/* Yo'l chizig'i */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-neutral-300" />
        <div className="absolute bottom-[-6px] left-0 right-0 flex justify-between px-2">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-1.5 w-6 rounded-full bg-neutral-200" />
          ))}
        </div>
      </div>

      <h1 className="relative mt-8 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
        Sahifa topilmadi
      </h1>

      <p className="relative mt-3 max-w-md text-neutral-600">
        Robotimiz bu sahifani qidirdi, lekin u xaritada mavjud emas. Manzilni
        tekshiring yoki asosiy sahifaga qayting.
      </p>

      <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
        >
          Bosh sahifaga qaytish
        </Link>
        <Link
          href="/robots"
          className="rounded-full bg-neutral-100 px-6 py-2.5 text-sm font-medium text-neutral-900 transition-colors hover:bg-neutral-200"
        >
          Robotlarni ko‘rish
        </Link>
      </div>
    </main>
  );
}
