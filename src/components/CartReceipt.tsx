import type { CartItem } from "@/lib/cart-context";
import { formatPrice } from "@/lib/format";
import HappyRobot from "@/components/HappyRobot";

type CartReceiptProps = {
  items: CartItem[];
  totalPrice: number;
  totalCount: number;
};

export default function CartReceipt({
  items,
  totalPrice,
  totalCount,
}: CartReceiptProps) {
  return (
    <section aria-label="Buyurtma cheki" className="mt-8">
      <div className="relative overflow-hidden rounded-t-3xl bg-white p-6 font-mono text-sm text-neutral-800 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
        <div className="text-center">
          <p className="text-base font-bold tracking-[0.3em] text-neutral-900">
            CHEK
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            iRobot<span className="text-[#0071e3]">Shop</span>
          </p>
        </div>

        <div className="my-4 border-t border-dashed border-neutral-300" />

        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="flex justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate">{item.name}</p>
                <p className="text-xs text-neutral-500">
                  {item.quantity} × {formatPrice(item.price)}
                </p>
              </div>
              <span className="shrink-0 font-medium">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="my-4 border-t border-dashed border-neutral-300" />

        <div className="flex justify-between text-neutral-600">
          <span>Mahsulotlar soni</span>
          <span>{totalCount} ta</span>
        </div>
        <div className="mt-2 flex justify-between text-base font-bold text-neutral-900">
          <span>JAMI</span>
          <span>{formatPrice(totalPrice)}</span>
        </div>

        <p className="mt-6 pb-24 text-center text-xs text-neutral-500">
          Xaridingiz uchun rahmat!
        </p>

        {/* Pechat: chekning pastki o'ng burchagida, biroz qiyshaygan */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-5 right-4 -rotate-12 opacity-80"
        >
          <div className="relative h-[120px] w-[120px]">
            <svg
              width="120"
              height="120"
              viewBox="0 0 120 120"
              fill="none"
              className="absolute inset-0"
            >
              <defs>
                <path
                  id="cr-stamp-ring"
                  d="M 60,60 m -46,0 a 46,46 0 1,1 92,0 a 46,46 0 1,1 -92,0"
                />
              </defs>

              {/* Tashqi va ichki halqalar */}
              <circle
                cx="60"
                cy="60"
                r="57"
                stroke="#0071e3"
                strokeWidth="2.5"
              />
              <circle
                cx="60"
                cy="60"
                r="36"
                stroke="#0071e3"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Halqa bo'ylab yozuv */}
              <text
                fill="#0071e3"
                fontSize="9.5"
                fontWeight="700"
                letterSpacing="1"
              >
                <textPath
                  href="#cr-stamp-ring"
                  textLength="282"
                  lengthAdjust="spacing"
                >
                  iRobotShop ★ TABRIKLAYMIZ ★ XARIDINGIZ UCHUN RAHMAT ★
                </textPath>
              </text>
            </svg>

            {/* Markazda quvnoq robot */}
            <div className="absolute inset-0 flex items-center justify-center">
              <HappyRobot size="sm" />
            </div>
          </div>
        </div>
      </div>

      {/* Pastki tishli chiziq */}
      <div
        aria-hidden
        className="h-2.5 w-full"
        style={{
          backgroundColor: "#fafafa",
          backgroundImage:
            "linear-gradient(135deg, #ffffff 25%, transparent 25%), linear-gradient(225deg, #ffffff 25%, transparent 25%)",
          backgroundSize: "12px 12px",
          backgroundPosition: "0 0",
        }}
      />
    </section>
  );
}
