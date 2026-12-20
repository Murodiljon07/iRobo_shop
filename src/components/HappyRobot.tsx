type HappyRobotProps = {
  size?: "sm" | "lg";
  className?: string;
};

export default function HappyRobot({
  size = "lg",
  className = "",
}: HappyRobotProps) {
  const isLg = size === "lg";

  return (
    <span className={`hr-bob inline-block ${className}`}>
      <style>{`
        @keyframes hr-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        @keyframes hr-wave {
          0%, 100% { transform: rotate(0deg); }
          20% { transform: rotate(-28deg); }
          40% { transform: rotate(8deg); }
          60% { transform: rotate(-24deg); }
          80% { transform: rotate(4deg); }
        }
        @keyframes hr-blink {
          0%, 92%, 100% { transform: scaleY(1); }
          96% { transform: scaleY(0.1); }
        }
        @keyframes hr-antenna {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.25; }
        }
        .hr-bob { animation: hr-bob 2s ease-in-out infinite; }
        .hr-arm {
          transform-box: fill-box;
          transform-origin: 50% 0%;
          animation: hr-wave 2.6s ease-in-out infinite;
        }
        .hr-eye {
          transform-box: fill-box;
          transform-origin: center;
          animation: hr-blink 4s infinite;
        }
        .hr-antenna { animation: hr-antenna 1.2s steps(2, start) infinite; }
        @media (prefers-reduced-motion: reduce) {
          .hr-bob, .hr-arm, .hr-eye, .hr-antenna { animation: none; }
        }
      `}</style>

      <svg
        width={isLg ? 96 : 40}
        height={isLg ? 112 : 46}
        viewBox="0 0 96 112"
        fill="none"
        aria-hidden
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
        <circle cx="48" cy="4" r="4" fill="#ef4444" className="hr-antenna" />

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
        <rect x="26" y="28" width="44" height="22" rx="8" fill="#171717" />

        {/* Ko'zlar */}
        <rect
          x="34"
          y="34"
          width="8"
          height="8"
          rx="2"
          fill="#38bdf8"
          className="hr-eye"
        />
        <rect
          x="54"
          y="34"
          width="8"
          height="8"
          rx="2"
          fill="#38bdf8"
          className="hr-eye"
        />

        {/* Tabassum */}
        <path
          d="M40 45 Q48 51 56 45"
          stroke="#38bdf8"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Yonoqlar */}
        <circle cx="24" cy="54" r="3" fill="#fda4af" opacity="0.8" />
        <circle cx="72" cy="54" r="3" fill="#fda4af" opacity="0.8" />

        {/* Tana */}
        <rect x="24" y="66" width="48" height="26" rx="6" fill="#0071e3" />
        <circle cx="48" cy="79" r="4" fill="#ffffff" opacity="0.9" />

        {/* Qo'llar: o'ngi salom beradi */}
        <rect x="6" y="68" width="10" height="20" rx="5" fill="#d4d4d4" />
        <rect
          x="80"
          y="68"
          width="10"
          height="20"
          rx="5"
          fill="#d4d4d4"
          className="hr-arm"
        />

        {/* Oyoqlar */}
        <rect x="32" y="94" width="12" height="10" rx="3" fill="#171717" />
        <rect x="52" y="94" width="12" height="10" rx="3" fill="#171717" />
      </svg>
    </span>
  );
}
