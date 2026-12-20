import Link from "next/link";

const faqs = [
  {
    q: "Buyurtmani qanday berish mumkin?",
    a: "Mahsulot kartochkasidagi “Savatga qo‘shish” tugmasini bosing, so‘ng savat sahifasiga o‘tib “Buyurtma berish” tugmasini bosing.",
  },
  {
    q: "Yetkazib berish qancha vaqt oladi?",
    a: "Toshkent bo‘ylab odatda 1–2 kun, viloyatlarga 2–5 kun ichida yetkaziladi. Aniq muddat buyurtma tasdiqlangandan keyin xabar qilinadi.",
  },
  {
    q: "Robotga kafolat bormi?",
    a: "Ha, barcha robotlarga rasmiy kafolat beriladi. Kafolat muddati mahsulot sahifasida ko‘rsatilgan.",
  },
  {
    q: "Buyurtmani qaytarish mumkinmi?",
    a: "Mahsulot ishlatilmagan va o‘z qadoqida bo‘lsa, yetkazib berilgan kundan boshlab 14 kun ichida qaytarish mumkin.",
  },
  {
    q: "To‘lovning qanday usullari bor?",
    a: "Naqd pul, bank kartasi va onlayn to‘lov usullari qabul qilinadi. Mavjud usullar buyurtma bosqichida ko‘rsatiladi.",
  },
];

export default function SupportPage() {
  return (
    <main className="relative mx-auto flex w-full max-w-3xl flex-col items-center overflow-hidden px-4 pb-32 pt-24 md:pb-16 md:pt-20">
      <style>{`
        @keyframes sp-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes sp-blink {
          0%, 90%, 100% { transform: scaleY(1); }
          94% { transform: scaleY(0.1); }
        }
        @keyframes sp-bubble {
          0%, 100% { opacity: 0.6; transform: translateY(0) scale(1); }
          50% { opacity: 1; transform: translateY(-3px) scale(1.05); }
        }
        .sp-bob { animation: sp-bob 2s ease-in-out infinite; }
        .sp-eye { transform-box: fill-box; transform-origin: center; animation: sp-blink 4s infinite; }
        .sp-bubble { transform-box: fill-box; transform-origin: center; animation: sp-bubble 2.4s ease-in-out infinite; }
        .sp-chev { transition: transform 0.2s ease; }
        details[open] .sp-chev { transform: rotate(180deg); }
        @media (prefers-reduced-motion: reduce) {
          .sp-bob, .sp-eye, .sp-bubble { animation: none; }
        }
      `}</style>

      {/* Robot va savol belgisi */}
      <div className="relative mt-4 flex h-40 w-40 items-center justify-center">
        <svg
          width="120"
          height="120"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden
          className="sp-bob"
        >
          {/* Savol belgisi pufagi */}
          <g className="sp-bubble">
            <circle cx="92" cy="18" r="13" fill="#0071e3" />
            <path
              d="M88 14a4 4 0 1 1 5.5 3.7c-.9.4-1.5 1.1-1.5 2.1v.7"
              stroke="#fff"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="92" cy="26" r="1.4" fill="#fff" />
          </g>

          {/* Antenna */}
          <line
            x1="50"
            y1="8"
            x2="50"
            y2="22"
            stroke="#737373"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="50" cy="8" r="4" fill="#0071e3" />

          {/* Bosh */}
          <rect
            x="20"
            y="22"
            width="60"
            height="44"
            rx="14"
            fill="#ffffff"
            stroke="#d4d4d4"
            strokeWidth="2"
          />
          <rect x="28" y="32" width="44" height="20" rx="8" fill="#171717" />
          <rect
            x="35"
            y="39"
            width="8"
            height="6"
            rx="2"
            fill="#38bdf8"
            className="sp-eye"
          />
          <rect
            x="57"
            y="39"
            width="8"
            height="6"
            rx="2"
            fill="#38bdf8"
            className="sp-eye"
          />

          {/* Tana */}
          <rect x="26" y="70" width="48" height="28" rx="6" fill="#0071e3" />
          <circle cx="50" cy="84" r="4" fill="#ffffff" opacity="0.9" />

          {/* Qo'llar */}
          <rect x="10" y="74" width="10" height="20" rx="5" fill="#d4d4d4" />
          <rect x="70" y="74" width="10" height="20" rx="5" fill="#d4d4d4" />

          {/* Oyoqlar */}
          <rect x="32" y="100" width="12" height="10" rx="3" fill="#171717" />
          <rect x="56" y="100" width="12" height="10" rx="3" fill="#171717" />
        </svg>
      </div>

      <p className="mt-2 text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
        Yordam markazi
      </p>
      <h1 className="mt-3 text-center text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
        Qanday yordam bera olamiz?
      </h1>
      <p className="mt-3 max-w-md text-center text-neutral-600">
        Ko‘p so‘raladigan savollarga javob toping yoki biz bilan bog‘laning.
      </p>

      {/* Savollar */}
      <section aria-labelledby="faq-title" className="mt-10 w-full">
        <h2 id="faq-title" className="mb-4 text-xl font-bold text-neutral-900">
          Ko‘p so‘raladigan savollar
        </h2>
        <div className="flex flex-col gap-3">
          {faqs.map((item) => (
            <details
              key={item.q}
              className="group rounded-3xl border border-white/70 bg-white p-5 shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-neutral-900">
                {item.q}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden
                  className="sp-chev shrink-0 text-neutral-500"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* Aloqa */}
      <section aria-labelledby="contact-title" className="mt-10 w-full">
        <h2
          id="contact-title"
          className="mb-4 text-xl font-bold text-neutral-900"
        >
          Biz bilan bog‘laning
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          <a
            href="tel:+998900000000"
            className="rounded-3xl border border-white/70 bg-white p-5 text-center shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5"
          >
            <p className="text-sm text-neutral-500">Telefon</p>
            <p className="mt-1 font-semibold text-neutral-900">
              +998 90 000 00 00
            </p>
          </a>
          <a
            href="mailto:support@irobotshop.uz"
            className="rounded-3xl border border-white/70 bg-white p-5 text-center shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5"
          >
            <p className="text-sm text-neutral-500">Email</p>
            <p className="mt-1 font-semibold text-neutral-900">
              support@irobotshop.uz
            </p>
          </a>
          <a
            href="https://t.me/irobotshop"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-3xl border border-white/70 bg-white p-5 text-center shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5"
          >
            <p className="text-sm text-neutral-500">Telegram</p>
            <p className="mt-1 font-semibold text-neutral-900">@irobotshop</p>
          </a>
        </div>
        <p className="mt-4 text-center text-xs text-neutral-500">
          Ish vaqti: dushanba–shanba, 09:00–18:00
        </p>
      </section>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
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
