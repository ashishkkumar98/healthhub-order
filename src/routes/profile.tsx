import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, MapPin, Package, RefreshCw } from "lucide-react";
import { AppBar, Screen } from "@/components/app-bar";
import { TabBar } from "@/components/tab-bar";
import { ProfilePill } from "@/components/home-widgets";
import { deliveryAddress } from "@/data/mock";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Profile — MediOrder" },
      { name: "description", content: "Manage family profiles, address and order shortcuts." },
      { property: "og:title", content: "Profile — MediOrder" },
      {
        property: "og:description",
        content: "Manage family profiles, address and order shortcuts.",
      },
    ],
  }),
  component: ProfileScreen,
});

function ProfileScreen() {
  return (
    <>
      <AppBar title="Profile" left="none" />
      <Screen className="space-y-3">
        <ProfilePill />

        <div
          className="flex items-start gap-3 rounded-card border border-border bg-surface p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-400">
            <MapPin size={20} strokeWidth={1.75} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold text-text">{deliveryAddress.label}</p>
            <p className="mt-1 text-[13px] leading-5 text-text-muted">{deliveryAddress.line}</p>
            <p className="mt-1 text-[13px] text-text-muted tabular">{deliveryAddress.phone}</p>
          </div>
        </div>

        <Link
          to="/orders"
          className="press flex h-14 items-center gap-3 rounded-card border border-border bg-surface px-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary-400">
            <Package size={20} strokeWidth={1.75} />
          </span>
          <span className="flex-1 text-[15px] font-medium text-text">My orders</span>
          <ChevronRight size={20} strokeWidth={1.75} className="text-text-muted" />
        </Link>

        <Link
          to="/refill"
          className="press flex h-14 items-center gap-3 rounded-card border border-border bg-surface px-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary-400">
            <RefreshCw size={20} strokeWidth={1.75} />
          </span>
          <span className="flex-1 text-[15px] font-medium text-text">Refill medicines</span>
          <ChevronRight size={20} strokeWidth={1.75} className="text-text-muted" />
        </Link>
      </Screen>
      <TabBar />
    </>
  );
}
