"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "./material-icon";

const desktopLinks = [
  { href: "/", label: "Dashboard" },
  { href: "/history", label: "History" },
  { href: "/favorites", label: "Favorites" },
  { href: "/settings", label: "Settings" },
] as const;

type AppHeaderProps = {
  stickyStyle?: "sticky" | "fixed";
};

export function AppHeader({ stickyStyle = "sticky" }: AppHeaderProps) {
  const pathname = usePathname();

  const positionClass =
    stickyStyle === "fixed"
      ? "fixed left-0 right-0 top-0 z-50 bg-[#f8faf9] transition-colors duration-300 dark:bg-slate-950"
      : "sticky top-0 z-50 bg-[#f8faf9] transition-colors duration-300 dark:bg-slate-950";

  return (
    <header className={positionClass}>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-8 py-4 md:py-6">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-primary dark:text-[#8FA998]"
        >
          The Mindful Ledger
        </Link>
        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-8 md:flex">
            {desktopLinks.map(({ href, label }) => {
              const active =
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`font-manrope text-sm uppercase tracking-wide transition-colors duration-300 ${
                    active
                      ? "font-semibold text-primary dark:text-[#8FA998]"
                      : "text-slate-500 hover:text-primary dark:text-slate-400"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-4">
            <button
              type="button"
              className="text-primary transition-transform duration-300 hover:scale-110 dark:text-[#8FA998]"
              aria-label="Calendar"
            >
              <MaterialIcon name="calendar_today" />
            </button>
            <button
              type="button"
              className="text-primary transition-transform duration-300 hover:scale-110 dark:text-[#8FA998]"
              aria-label="Account"
            >
              <MaterialIcon name="account_circle" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
