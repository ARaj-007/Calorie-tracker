"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MaterialIcon } from "./material-icon";

type Item = {
  href: string;
  label: string;
  icon: string;
};

export function BottomNav() {
  const pathname = usePathname();
  const logFlow = pathname.startsWith("/log");

  const mainItems: Item[] = [
    { href: "/", label: "Dashboard", icon: "space_dashboard" },
    { href: "/history", label: "History", icon: "history_edu" },
    { href: "/favorites", label: "Favorites", icon: "star" },
    { href: "/settings", label: "Settings", icon: "settings" },
  ];

  const logItems: Item[] = [
    { href: "/", label: "Dashboard", icon: "space_dashboard" },
    { href: "/history", label: "History", icon: "history_edu" },
    { href: "/log/confirm", label: "Log", icon: "add_circle" },
    { href: "/settings", label: "Settings", icon: "settings" },
  ];

  const items = logFlow ? logItems : mainItems;

  return (
    <nav className="fixed bottom-0 left-0 z-50 flex w-full justify-around rounded-t-3xl bg-white/80 px-6 pb-8 pt-4 shadow-[0_-8px_32px_rgba(42,52,52,0.06)] backdrop-blur-xl dark:bg-slate-900/80 md:hidden">
      {items.map(({ href, label, icon }) => {
        const active =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={`${href}-${label}`}
            href={href}
            className={`flex flex-col items-center justify-center px-5 py-2 transition-transform duration-300 hover:scale-105 ${
              active
                ? "rounded-2xl bg-[#f0f4f3] text-primary dark:bg-slate-800 dark:text-[#8FA998]"
                : "text-slate-400 dark:text-slate-500"
            }`}
          >
            <MaterialIcon name={icon} filled={active} />
            <span className="mt-1 font-manrope text-[11px] font-medium tracking-tight">
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
