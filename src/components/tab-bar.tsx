import { Link } from "@tanstack/react-router";
import { ClipboardList, Home, Package, Pill, User } from "lucide-react";

const tabs = [
  { to: "/", label: "Home", icon: Home, exact: true },
  { to: "/medicines", label: "Medicines", icon: Pill, exact: false },
  { to: "/prescriptions", label: "Prescriptions", icon: ClipboardList, exact: false },
  { to: "/orders", label: "Orders", icon: Package, exact: false },
  { to: "/profile", label: "Profile", icon: User, exact: false },
] as const;

export function TabBar() {
  return (
    <nav
      className="flex h-16 shrink-0 items-stretch border-t border-border bg-surface"
      style={{ boxShadow: "var(--shadow-bar)" }}
      aria-label="Primary"
    >
      {tabs.map(({ to, label, icon: Icon, exact }) => (
        <Link
          key={to}
          to={to}
          activeOptions={{ exact }}
          className="flex flex-1 flex-col items-center justify-center gap-1 text-text-muted data-[status=active]:font-semibold data-[status=active]:text-primary-900"
        >
          <Icon size={20} strokeWidth={1.75} />
          <span className="text-[11px] leading-none">{label}</span>
        </Link>
      ))}
    </nav>
  );
}
