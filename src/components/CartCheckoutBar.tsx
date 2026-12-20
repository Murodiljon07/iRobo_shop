import { formatPrice } from "@/lib/format";
import HappyRobot from "@/components/HappyRobot";

type CartCheckoutBarProps = {
  totalPrice: number;
  totalCount: number;
};

export default function CartCheckoutBar({
  totalPrice,
  totalCount,
}: CartCheckoutBarProps) {
  return (
    // left-3 chapdan, right-[88px] o'ngdan joy qoldiradi: yordam tugmasi shu joyda turadi
    <div className="cb-glow fixed bottom-[calc(env(safe-area-inset-bottom)+96px)] left-3 right-[88px] z-[80] mx-auto max-w-3xl rounded-3xl border border-white/70 bg-white/95 p-3 pl-4 shadow-[0_12px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl md:bottom-6 md:right-[104px]">
      <style>{`
        @keyframes cb-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,113,227,0.35); }
          70% { box-shadow: 0 0 0 10px rgba(0,113,227,0); }
        }
        .cb-glow { animation: cb-glow 2.4s ease-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .cb-glow { animation: none; }
        }
      `}</style>

      <div className="flex items-center gap-3">
        <HappyRobot size="sm" />

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs text-neutral-500">
            {totalCount} ta mahsulot
          </p>
          <p className="truncate text-lg font-bold leading-tight text-neutral-900">
            {formatPrice(totalPrice)}
          </p>
        </div>

        <button
          type="button"
          className="shrink-0 rounded-full bg-[#0071e3] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0066cc] md:px-5"
        >
          Buyurtma 🎉
        </button>
      </div>
    </div>
  );
}
