"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const active = pathname === href;
  return (
    <Link
      href={href}
      className={[
        "text-[13px] font-medium tracking-wide transition-colors",
        active ? "text-primary" : "text-muted-foreground hover:text-foreground",
        className,
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
