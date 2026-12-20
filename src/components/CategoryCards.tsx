import Link from "next/link";

type Category = {
  slug: string;
  name: string;
  description: string;
  icon: string;
};

type CategoryCardsProps = {
  categories: readonly Category[];
  counts: Record<string, number>;
};

export default function CategoryCards({
  categories,
  counts,
}: CategoryCardsProps) {
  return (
    <>
      <style>{`
        @keyframes cc-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes cc-antenna {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes cc-wave {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-18deg); }
          50% { transform: rotate(12deg); }
          75% { transform: rotate(-12deg); }
        }
        @keyframes cc-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        .cc-card:hover .cc-bob,
        .cc-card:focus-visible .cc-bob {
          animation: cc-bob 1.4s ease-in-out infinite;
        }
        .cc-antenna { animation: cc-antenna 1.2s steps(2, start) infinite; }
        .cc-arm {
          transform-box: fill-box;
          transform-origin: 50% 0%;
        }
        .cc-card:hover .cc-arm,
        .cc-card:focus-visible .cc-arm {
          animation: cc-wave 1s ease-in-out infinite;
        }
        .cc-eye { transform-box: fill-box; transform-origin: center; animation: cc-blink 4s infinite; }
        .cc-arrow { transition: transform 0.3s ease; }
        .cc-card:hover .cc-arrow,
        .cc-card:focus-visible .cc-arrow {
          transform: translateX(4px);
        }
        @media (prefers-reduced-motion: reduce) {
          .cc-bob, .cc-antenna, .cc-arm, .cc-eye, .cc-arrow { animation: none !important; transition: none; }
        }
      `}</style>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <li key={cat.slug}>
            <Link
              href={`/robo?category=${cat.slug}`}
              className="cc-card group relative flex h-full flex-col gap-3 overflow-hidden rounded-3xl border border-white/70 bg-white p-6 shadow-[0_8px_32px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_48px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071e3]"
            >
              <div className="flex items-start justify-between">
                {/* Robot boshi: kategoriya ikonkasi ichida */}
                <div className="cc-bob relative">
                  <svg
                    width="64"
                    height="72"
                    viewBox="0 0 64 72"
                    fill="none"
                    aria-hidden
                  >
                    {/* Antenna */}
                    <line
                      x1="32"
                      y1="2"
                      x2="32"
                      y2="12"
                      stroke="#737373"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="32"
                      cy="2"
                      r="3"
                      fill="#ef4444"
                      className="cc-antenna"
                    />

                    {/* Bosh */}
                    <rect
                      x="10"
                      y="12"
                      width="44"
                      height="32"
                      rx="10"
                      fill="#ffffff"
                      stroke="#d4d4d4"
                      strokeWidth="2"
                    />
                    <rect
                      x="16"
                      y="19"
                      width="32"
                      height="16"
                      rx="6"
                      fill="#171717"
                    />
                    <rect
                      x="22"
                      y="24"
                      width="5"
                      height="5"
                      rx="1.5"
                      fill="#38bdf8"
                      className="cc-eye"
                    />
                    <rect
                      x="37"
                      y="24"
                      width="5"
                      height="5"
                      rx="1.5"
                      fill="#38bdf8"
                      className="cc-eye"
                    />

                    {/* Tana */}
                    <rect
                      x="16"
                      y="46"
                      width="32"
                      height="20"
                      rx="5"
                      fill="#0071e3"
                    />
                    <circle
                      cx="32"
                      cy="56"
                      r="2.5"
                      fill="#ffffff"
                      opacity="0.9"
                    />

                    {/* Chap qo'l: hover da to'lqinlanadi */}
                    <rect
                      x="6"
                      y="48"
                      width="6"
                      height="14"
                      rx="3"
                      fill="#d4d4d4"
                      className="cc-arm"
                    />
                    {/* O'ng qo'l */}
                    <rect
                      x="52"
                      y="48"
                      width="6"
                      height="14"
                      rx="3"
                      fill="#d4d4d4"
                    />
                  </svg>
                </div>

                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-medium text-neutral-600">
                  {counts[cat.slug] ?? 0} ta
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span aria-hidden className="text-xl">
                  {cat.icon}
                </span>
                <h2 className="text-lg font-semibold text-neutral-900 transition-colors group-hover:text-[#0071e3]">
                  {cat.name}
                </h2>
              </div>

              <p className="text-sm text-neutral-600">{cat.description}</p>

              <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-medium text-[#0071e3]">
                Mahsulotlarni ko‘rish
                <span aria-hidden className="cc-arrow inline-block">
                  →
                </span>
              </span>

              {/* Pastki chiziq: hover da to'liq ko'rinadi */}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[#0071e3] transition-transform duration-500 group-hover:scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
