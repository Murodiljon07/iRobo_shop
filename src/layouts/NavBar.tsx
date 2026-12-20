"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { Icon } from "@/assets/IconFunction";

const links = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/robo", label: "Robo" },
  { href: "/compare", label: "Solishtirish" },
  { href: "/cart", label: "Savat" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      aria-label="Asosiy navigatsiya"
      className={`fixed inset-x-3 z-[100] rounded-full border border-white/70 bg-white/95 backdrop-blur-xl transition-all duration-300
    bottom-[calc(env(safe-area-inset-bottom)+12px)]
    md:inset-x-4 md:bottom-auto md:top-3
    ${
      scrolled
        ? "shadow-[0_12px_40px_rgba(0,0,0,0.15)]"
        : "shadow-[0_8px_32px_rgba(0,0,0,0.10)]"
    }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center md:h-14 md:justify-between md:pl-5 md:pr-2">
        {/* Logo faqat katta ekranda */}
        <Link
          href="/"
          className="hidden whitespace-nowrap text-[1.05rem] font-bold tracking-tight text-neutral-900 md:block"
        >
          iRobot<span className="font-medium text-[#0071e3]">Shop</span>
        </Link>

        <ul className="flex w-full items-center justify-around md:w-auto md:justify-start md:gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[11px] transition-colors
                    md:flex-row md:px-3.5 md:py-2 md:text-sm
                    ${
                      active
                        ? "text-[#0071e3] font-semibold"
                        : "text-neutral-700 hover:text-black"
                    }
                    md:hover:bg-black/5`}
                >
                  <span className="relative">
                    <Icon name={link.href} />
                    {link.href === "/cart" && totalCount > 0 && (
                      <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0071e3] px-1 text-[10px] font-bold leading-none text-white">
                        {totalCount > 99 ? "99+" : totalCount}
                      </span>
                    )}
                  </span>
                  <span>{link.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
