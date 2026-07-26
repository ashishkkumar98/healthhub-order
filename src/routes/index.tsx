import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Bell,
  ChevronRight,
  FolderHeart,
  Menu,
  Search,
  Stethoscope,
  TestTube,
  User,
  Pill,
} from "lucide-react";
import { toast } from "sonner";
import { TabBar } from "@/components/tab-bar";
import { Screen } from "@/components/app-bar";
import { LocationCard, ProfilePill } from "@/components/home-widgets";
import { MedicineBagArt } from "@/components/illustrations";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediOrder — Order medicines from nearby pharmacies" },
      {
        name: "description",
        content:
          "Order medicines, compare prices across nearby pharmacies and track deliveries in one app.",
      },
      { property: "og:title", content: "MediOrder — Order medicines" },
      {
        property: "og:description",
        content: "Compare medicine prices across nearby pharmacies and order in minutes.",
      },
    ],
  }),
  component: Index,
});

const quickActions = [
  { label: "Lab Tests", tint: "bg-tint-blue", icon: TestTube },
  { label: "Doctor Consult", tint: "bg-tint-amber", icon: Stethoscope },
  { label: "Health Records", tint: "bg-tint-mint", icon: FolderHeart },
];

function Index() {
  const navigate = useNavigate();

  return (
    <>
      <header className="flex h-14 shrink-0 items-center px-4">
        <button
          type="button"
          aria-label="Open menu"
          className="press flex size-11 items-center justify-center rounded-full text-text"
        >
          <Menu size={22} strokeWidth={1.75} />
        </button>
        <div className="flex flex-1 justify-center">
          <span className="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-muted">
            <User size={20} strokeWidth={1.75} />
          </span>
        </div>
        <button
          type="button"
          aria-label="Notifications, 1 unread"
          className="press relative flex size-11 items-center justify-center rounded-full text-text"
        >
          <Bell size={22} strokeWidth={1.75} />
          <span className="absolute top-1 right-1 flex size-[18px] items-center justify-center rounded-full bg-primary-900 text-[11px] font-semibold text-white">
            1
          </span>
        </button>
      </header>

      <Screen className="space-y-3" padBottom={24}>
        <ProfilePill />
        <LocationCard />

        <div
          className="flex items-start gap-3 rounded-card border border-border bg-surface p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <Search size={20} strokeWidth={1.75} className="mt-0.5 shrink-0 text-text-muted" />
          <p className="text-[14px] leading-5 text-text uppercase">
            3rd/7-A, Inder Colony: Inder Colony New
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate({ to: "/medicines" })}
          className="press flex w-full items-center gap-3 rounded-card bg-primary-50 p-4 text-left"
        >
          <MedicineBagArt className="size-[68px] shrink-0 text-primary-400" />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-2">
              <Pill size={18} strokeWidth={1.75} className="text-primary-900" />
              <span className="font-display text-[21px] leading-7 font-bold whitespace-nowrap text-primary-900">
                Order Medicine
              </span>
            </span>
            <span className="mt-1 block text-[13px] text-text-muted">
              Browse & order medicines
            </span>
          </span>
          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-900 text-white">
            <ChevronRight size={20} strokeWidth={1.75} />
          </span>
        </button>

        <div className="grid grid-cols-3 gap-3 pt-1">
          {quickActions.map((a) => (
            <button
              key={a.label}
              type="button"
              onClick={() => toast("Coming soon")}
              className={`press flex h-[92px] flex-col items-start justify-end gap-1 rounded-card p-3 text-left ${a.tint}`}
            >
              <span className="flex size-7 items-center justify-center rounded-full bg-surface/70 text-text">
                <a.icon size={16} strokeWidth={1.75} />
              </span>
              <span className="text-[12px] leading-4 font-medium text-text">{a.label}</span>
            </button>
          ))}
        </div>

        <Link
          to="/orders"
          className="press flex h-14 items-center gap-3 rounded-card border border-border bg-surface px-4 text-[15px] font-medium text-text"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          My orders
          <ChevronRight size={20} strokeWidth={1.75} className="ml-auto text-text-muted" />
        </Link>
      </Screen>

      <TabBar />
    </>
  );
}
