"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { NavLink } from "./nav-link";
import { CartPill, CartPillSkeleton } from "./cart-pill";
import { MobileNav } from "./mobile-nav";
import { AccountPill } from "./account-pill";
import { brand } from "@/lib/brand";

// Single gold wordmark with transparent background — legible on both the
// transparent-over-hero and solid-white header states.
const LOGO_DARK_SRC = "/vians-clothing-logo.png";
const LOGO_LIGHT_SRC = "/vians-clothing-logo.png";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(!isHome);
  const transparent = isHome && !pastHero;

  useEffect(() => {
    if (!isHome) {
      setPastHero(true);
      return;
    }

    // Solid once the bottom of the hero scrolls above the header bar (~88px),
    // transparent again when it drops back below. We measure the sentinel's
    // live position on every scroll so both directions update continuously and
    // the result is independent of viewport/page height. Falls back to a small
    // fixed threshold if the sentinel is missing for any reason.
    const sentinel = document.getElementById("hero-sentinel");
    const onScroll = () => {
      const top = sentinel ? sentinel.getBoundingClientRect().top : 80 - window.scrollY;
      setPastHero(top <= 88);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 flex min-h-[72px] items-center justify-between px-5 py-3 transition-all duration-300 sm:px-10 ${
          transparent
            ? "border-transparent bg-transparent text-white"
            : "border-b border-black/10 bg-white/94 text-black shadow-[0_1px_0_rgba(0,0,0,.06)] backdrop-blur-md"
        }`}
      >
        <Link href="/" className="flex items-center gap-3" aria-label={brand.name}>
          <img
            src={transparent ? LOGO_LIGHT_SRC : LOGO_DARK_SRC}
            alt={brand.name}
            className="h-10 w-auto max-w-[150px] object-contain sm:h-12 sm:max-w-[180px]"
          />
          <span className="hidden text-[10px] uppercase tracking-[0.28em] opacity-75 md:inline">
            {brand.microTag}
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-7">
          <nav className="hidden items-center gap-5 text-[11px] uppercase tracking-[0.24em] sm:flex lg:gap-8">
            {brand.header.nav.map((link) => (
              <Suspense key={link.href} fallback={<NavLinkFallback>{link.label}</NavLinkFallback>}>
                <NavLink
                  href={link.href}
                  className={transparent ? "text-white! hover:text-white!" : "text-black! hover:text-black!"}
                >
                  {link.label}
                </NavLink>
              </Suspense>
            ))}
          </nav>
          <div className="hidden sm:block">
            <AccountPill />
          </div>
          <Suspense fallback={<CartPillSkeleton />}>
            <CartPill />
          </Suspense>
          <div className="sm:hidden">
            <MobileNav />
          </div>
        </div>
      </header>
      {!isHome && <div className="h-[72px]" aria-hidden />}
    </>
  );
}

function NavLinkFallback({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-medium uppercase tracking-[0.24em] opacity-70">
      {children}
    </span>
  );
}
