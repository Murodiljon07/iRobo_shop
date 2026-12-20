"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart-context";
import { useAuth } from "@/lib/auth-context";
import { Icon } from "@/assets/IconFunction";
import logo from "@/assets/logo.jpg";
import NavSearch from "@/components/NavSearch";

const links = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/robo", label: "Robo" },
  { href: "/compare", label: "Solishtirish" },
  { href: "/cart", label: "Savat" },
];

const itemClass = (active: boolean) =>
  `flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[11px] transition-colors
  md:flex-row md:px-3.5 md:py-2 md:text-sm
  ${active ? "text-[#0071e3] font-semibold" : "text-neutral-700 hover:text-black"}
  md:hover:bg-black/5`;

export default function Navbar() {
  const pathname = usePathname();
  const { totalCount } = useCart();
  const { user, hydrated } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLoggedIn = hydrated && !!user;
  const profileHref = isLoggedIn ? "/profile" : "/login";
  const profileLabel = isLoggedIn ? user?.name || "Profil" : "Kirish";
  const profileActive = pathname === profileHref;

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
      <div className="mx-auto flex h-16 max-w-5xl items-center md:h-14 md:justify-start md:pl-5 md:pr-2">
        {/* Logo faqat katta ekranda */}
        <Link
          href="/"
          className="hidden whitespace-nowrap text-[1.5rem] font-bold tracking-tight text-neutral-900 md:flex md:items-center"
        >
          <img src={logo.src} alt="iRobot Shop" className="mr-2 h-12 w-12" />
          <span className="font-bold text-[#0071e3]">i</span>
          Robot
        </Link>

        {/* Qidiruv: desktopda logodan keyin, mobilda lupa tugmasi */}
        <NavSearch />

        <ul className="flex w-full items-center justify-around md:w-auto md:justify-start md:gap-1">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={itemClass(active)}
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

          {/* Profil: kirilmagan bo'lsa avtomatik /login ga yo'naltiriladi */}
          <li>
            <Link
              href={profileHref}
              aria-current={profileActive ? "page" : undefined}
              className={itemClass(profileActive)}
            >
              <span className="relative">
                {isLoggedIn ? (
                  <Avatar
                    initial={(user?.name || "?").charAt(0).toUpperCase()}
                  />
                ) : (
                  <PersonIcon />
                )}
              </span>
              <span className="max-w-[64px] truncate md:max-w-none">
                {profileLabel}
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

function PersonIcon() {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
    </svg>
  );
}

function Avatar({ initial }: { initial: string }) {
  return (
    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0071e3] text-[10px] font-bold text-white">
      {initial}
    </span>
  );
}
