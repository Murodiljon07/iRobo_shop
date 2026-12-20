"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function FloatingSupport() {
  const pathname = usePathname();

  // Yordam sahifasining o'zida tugma kerak emas
  if (pathname === "/support") return null;

  return (
    <div className="fs-wrap fixed bottom-[calc(env(safe-area-inset-bottom)+96px)] right-4 z-[90] flex flex-col items-end md:bottom-6 md:right-6">
      <style>{`
        @keyframes fs-bubble {
          0%, 4% { opacity: 0; transform: translateY(8px) scale(0.9); }
          10%, 30% { opacity: 1; transform: translateY(0) scale(1); }
          36%, 100% { opacity: 0; transform: translateY(-6px) scale(0.95); }
        }
        @keyframes fs-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
        @keyframes fs-antenna {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        @keyframes fs-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes fs-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,113,227,0.45); }
          70% { box-shadow: 0 0 0 10px rgba(0,113,227,0); }
        }
        .fs-bubble {
          animation: fs-bubble 7s ease-in-out infinite;
          transform-origin: bottom right;
        }
        .fs-bob { animation: fs-bob 2s ease-in-out infinite; }
        .fs-antenna { animation: fs-antenna 1.2s steps(2, start) infinite; }
        .fs-eye { transform-box: fill-box; transform-origin: center; animation: fs-blink 4s infinite; }
        .fs-btn { animation: fs-glow 2.4s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .fs-bubble, .fs-bob, .fs-antenna, .fs-eye, .fs-btn { animation: none; }
          .fs-bubble { opacity: 1; }
        }
      `}</style>

      {/* Bulutcha: vaqti-vaqti bilan yuqoriga chiqadi */}
      <div
        role="status"
        className="fs-bubble pointer-events-none mb-3 max-w-[200px] rounded-2xl rounded-br-sm border border-white/70 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 shadow-[0_12px_40px_rgba(0,0,0,0.15)]"
      >
        Qanday yordam kerak? 🤔
      </div>

      <Link
        href="/support"
        aria-label="Yordam: qanday yordam kerak?"
        className="fs-btn group relative flex h-14 w-14 items-center justify-center rounded-full bg-neutral-900 shadow-[0_12px_40px_rgba(0,0,0,0.25)] transition-transform duration-300 hover:scale-110 active:scale-95 md:h-16 md:w-16"
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden
          className="fs-bob"
        >
          {/* Antenna */}
          <line
            x1="32"
            y1="3"
            x2="32"
            y2="11"
            stroke="#a3a3a3"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle
            cx="32"
            cy="3"
            r="2.8"
            fill="#ef4444"
            className="fs-antenna"
          />

          {/* Bosh */}
          <rect x="13" y="11" width="38" height="28" rx="9" fill="#ffffff" />
          <rect x="18" y="17" width="28" height="15" rx="5" fill="#171717" />
          <rect
            x="23"
            y="21"
            width="5"
            height="6"
            rx="1.5"
            fill="#38bdf8"
            className="fs-eye"
          />
          <rect
            x="36"
            y="21"
            width="5"
            height="6"
            rx="1.5"
            fill="#38bdf8"
            className="fs-eye"
          />

          {/* Tana */}
          <rect x="18" y="42" width="28" height="16" rx="4" fill="#0071e3" />

          {/* Savol belgisi emblemasi */}
          <circle cx="32" cy="50" r="5" fill="#ffffff" />
          <path
            d="M30.2 48.6a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.4"
            stroke="#0071e3"
            strokeWidth="1.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="32" cy="52.6" r="0.7" fill="#0071e3" />

          {/* Qo'llar */}
          <rect x="8" y="43" width="6" height="12" rx="3" fill="#d4d4d4" />
          <rect x="50" y="43" width="6" height="12" rx="3" fill="#d4d4d4" />
        </svg>
      </Link>
    </div>
  );
}
