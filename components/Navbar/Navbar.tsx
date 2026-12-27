import Link from "next/link";
import { NavItem } from "@/components/Navbar/NavItem";
import ThemeToggle from "@/components/ui/theme-toggle";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-surface">
      <nav className="mx-auto flex min-h-14 max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6">
        <Link
          href="/"
          className="shrink-0 text-sm font-semibold whitespace-nowrap text-foreground"
        >
          Mini Job Portal
        </Link>
        <div className="flex items-center gap-3 sm:gap-6">
          <NavItem icon="briefcase" label="Jobs" href="/jobs" />
          <NavItem icon="building" label="Companies" href="/companies" />
          <NavItem icon="bookmark" label="Saved" href="/saved" />
          <NavItem icon="user" label="Profile" href="/profile" />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
