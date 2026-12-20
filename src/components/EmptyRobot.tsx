import Link from "next/link";

type EmptyRobotProps = {
  title?: string;
  description?: string;
  actionHref?: string;
  actionLabel?: string;
};

export default function EmptyRobot({
  title = "Bu kategoriyada hozircha mahsulot yo‘q",
  description = "Robotimiz omborni tekshirdi, lekin hozircha bu yerda hech narsa yo‘q. Tez orada yangi mahsulotlar qo‘shiladi.",
  actionHref = "/robo",
  actionLabel = "Boshqa kategoriyalar",
}: EmptyRobotProps) {
  return (
    <section className="relative flex flex-col items-center overflow-hidden rounded-3xl border border-white/70 bg-white px-6 py-12 text-center shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
      <style>{`
        @keyframes er-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes er-look {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-3px); }
          50% { transform: translateX(0); }
          75% { transform: translateX(3px); }
        }
        @keyframes er-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes er-antenna {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes er-bubble {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.8; }
          50% { transform: translateY(-6px) scale(1.08); opacity: 1; }
        }
        @keyframes er-flap {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-6deg); }
        }
        @keyframes er-dust {
          0% { transform: translate(0, 0) scale(0.6); opacity: 0; }
          40% { opacity: 1; }
          100% { transform: translate(-14px, -18px) scale(1); opacity: 0; }
        }
        .er-bob { animation: er-bob 2s ease-in-out infinite; }
        .er-look { animation: er-look 4s ease-in-out infinite; }
        .er-eye { transform-box: fill-box; transform-origin: center; animation: er-blink 4s infinite; }
        .er-antenna { animation: er-antenna 1.2s steps(2, start) infinite; }
        .er-bubble { transform-box: fill-box; transform-origin: center; animation: er-bubble 2.4s ease-in-out infinite; }
        .er-flap { transform-box: fill-box; transform-origin: 0% 100%; animation: er-flap 2.4s ease-in-out infinite; }
        .er-dust { animation: er-dust 2.2s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .er-bob, .er-look, .er-eye, .er-antenna, .er-bubble, .er-flap, .er-dust { animation: none; }
        }
      `}</style>

      <div className="relative mb-6 flex h-36 w-64 items-end justify-center">
        {/* Bo'sh quti */}
        <svg
          width="96"
          height="80"
          viewBox="0 0 96 80"
          fill="none"
          aria-hidden
          className="absolute bottom-0 right-2"
        >
          <rect x="10" y="30" width="76" height="46" rx="4" fill="#e5e5e5" />
          <rect
            x="10"
            y="30"
            width="76"
            height="46"
            rx="4"
            stroke="#d4d4d4"
            strokeWidth="2"
          />
          <path d="M14 46 H82" stroke="#d4d4d4" strokeWidth="2" />
          <g className="er-flap">
            <rect
              x="6"
              y="18"
              width="84"
              height="12"
              rx="3"
              fill="#f5f5f5"
              stroke="#d4d4d4"
              strokeWidth="2"
            />
          </g>
        </svg>

        {/* Savol belgisi pufagi */}
        <div className="er-bubble absolute right-10 top-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#0071e3] text-lg font-bold text-white shadow-md">
          ?
        </div>

        {/* Chang zarralari */}
        <span className="er-dust absolute bottom-12 right-20 h-1.5 w-1.5 rounded-full bg-neutral-300" />
        <span className="er-dust absolute bottom-14 right-24 h-1 w-1 rounded-full bg-neutral-300 [animation-delay:700ms]" />

        {/* Robot */}
        <div className="er-bob relative -ml-8">
          <svg
            width="96"
            height="112"
            viewBox="0 0 96 112"
            fill="none"
            aria-hidden
          >
            {/* Antenna */}
            <line
              x1="40"
              y1="4"
              x2="40"
              y2="18"
              stroke="#737373"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle
              cx="40"
              cy="4"
              r="4"
              fill="#ef4444"
              className="er-antenna"
            />

            {/* Bosh */}
            <rect
              x="12"
              y="18"
              width="56"
              height="44"
              rx="14"
              fill="#ffffff"
              stroke="#d4d4d4"
              strokeWidth="2"
            />
            <rect x="20" y="28" width="40" height="22" rx="8" fill="#171717" />

            {/* Ko'zlar: qidirayotgandek qaraydi */}
            <g className="er-look">
              <rect
                x="27"
                y="36"
                width="7"
                height="8"
                rx="2"
                fill="#38bdf8"
                className="er-eye"
              />
              <rect
                x="45"
                y="36"
                width="7"
                height="8"
                rx="2"
                fill="#38bdf8"
                className="er-eye"
              />
            </g>

            {/* Og'iz: hayron */}
            <circle cx="40" cy="56" r="2" fill="#171717" />

            {/* Tana */}
            <rect x="20" y="66" width="40" height="26" rx="6" fill="#0071e3" />
            <circle cx="40" cy="79" r="3.5" fill="#ffffff" opacity="0.9" />

            {/* Qo'llar */}
            <rect x="6" y="68" width="9" height="18" rx="4.5" fill="#d4d4d4" />
            <rect x="75" y="68" width="9" height="18" rx="4.5" fill="#d4d4d4" />

            {/* G'ildiraklar */}
            <circle cx="28" cy="100" r="8" fill="#171717" />
            <circle cx="52" cy="100" r="8" fill="#171717" />
          </svg>
        </div>
      </div>

      <p className="text-sm font-semibold uppercase tracking-widest text-[#0071e3]">
        Bo‘sh kategoriya
      </p>
      <h2 className="mt-2 text-xl font-bold text-neutral-900">{title}</h2>
      <p className="mt-2 max-w-md text-sm text-neutral-600">{description}</p>

      <Link
        href={actionHref}
        className="mt-6 inline-block rounded-full bg-neutral-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700"
      >
        {actionLabel}
      </Link>
    </section>
  );
}
