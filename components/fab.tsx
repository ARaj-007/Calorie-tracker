"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "./material-icon";

export function Fab() {
  const pathname = usePathname();
  if (
    pathname.startsWith("/log") ||
    pathname === "/history" ||
    pathname === "/settings"
  ) {
    return null;
  }

  const favoritesStyle = pathname === "/favorites";
  const positionClass = favoritesStyle
    ? "bottom-10 right-8 hidden md:flex"
    : "bottom-32 right-8 md:bottom-8 md:right-8";

  return (
    <Link
      href="/log/confirm"
      className={`fixed z-[60] flex h-16 w-16 items-center justify-center rounded-full bg-primary text-on-primary shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 md:shadow-[0_8px_32px_rgba(42,52,52,0.15)] ${positionClass}`}
      aria-label="Quick add"
    >
      <MaterialIcon name="add" className="text-3xl" />
    </Link>
  );
}
