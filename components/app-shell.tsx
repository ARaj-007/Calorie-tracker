"use client";

import { usePathname } from "next/navigation";
import { AppHeader } from "./app-header";
import { BottomNav } from "./bottom-nav";
import { Fab } from "./fab";

type AppShellProps = {
  children: React.ReactNode;
  showFab?: boolean;
};

export function AppShell({ children, showFab = true }: AppShellProps) {
  const pathname = usePathname();
  const headerSticky = pathname === "/" ? "fixed" : "sticky";

  return (
    <>
      <AppHeader stickyStyle={headerSticky} />
      {children}
      <BottomNav />
      {showFab ? <Fab /> : null}
    </>
  );
}
