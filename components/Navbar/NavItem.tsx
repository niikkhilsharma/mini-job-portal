import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  Building2,
  User,
  type LucideIcon,
} from "lucide-react";

const icons = {
  briefcase: Briefcase,
  building: Building2,
  bookmark: Bookmark,
  user: User,
} as const satisfies Record<string, LucideIcon>;

export type NavIconName = keyof typeof icons;

type NavItemProps = {
  icon: NavIconName;
  label: string;
  href: string;
};

export function NavItem({ icon, label, href }: NavItemProps) {
  const Icon = icons[icon];

  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex items-center gap-1.5 p-1.5 text-sm text-muted transition-colors hover:text-primary focus-visible:text-primary focus-visible:outline-none sm:gap-2 sm:p-0"
    >
      <Icon aria-hidden className="size-4" />
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );
}
