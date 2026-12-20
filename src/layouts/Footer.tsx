import Link from "next/link";

const shopLinks = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/robo", label: "Robotlar" },
  { href: "/compare", label: "Solishtirish" },
  { href: "/cart", label: "Savat" },
];

const supportLinks = [
  { href: "/support", label: "Yordam" },
  { href: "/support#delivery", label: "Yetkazib berish" },
  { href: "/support#warranty", label: "Kafolat" },
  { href: "/support#returns", label: "Qaytarish" },
];

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white ">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 md:grid-cols-4">
        <div className="md:col-span-1">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-neutral-900"
          >
            iRobot<span className="font-medium text-[#0071e3]">Shop</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-neutral-600">
            Aqlli uy robotlari. Rasmiy kafolat va tez yetkazib berish.
          </p>
        </div>

        <nav aria-label="Do'kon" className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-neutral-900">Do‘kon</h3>
          <ul className="flex flex-col gap-2">
            {shopLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-neutral-600 transition-colors hover:text-neutral-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Yordam" className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-neutral-900">Yordam</h3>
          <ul className="flex flex-col gap-2">
            {supportLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-neutral-600 transition-colors hover:text-neutral-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold text-neutral-900">Aloqa</h3>
          <ul className="flex flex-col gap-2 text-sm text-neutral-600">
            {/* TODO: haqiqiy ma'lumotlar bilan almashtiring */}
            <li>
              <a href="tel:+998900000000" className="hover:text-neutral-900">
                +998 90 000 00 00
              </a>
            </li>
            <li>
              <a
                href="mailto:info@irobotshop.uz"
                className="hover:text-neutral-900"
              >
                info@irobotshop.uz
              </a>
            </li>
            <li>Toshkent, O‘zbekiston</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-neutral-500 md:flex-row">
          <p>© {year} iRobot Shop. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-4">
            <Link href="/support#privacy" className="hover:text-neutral-900">
              Maxfiylik siyosati
            </Link>
            <Link href="/support#terms" className="hover:text-neutral-900">
              Foydalanish shartlari
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
