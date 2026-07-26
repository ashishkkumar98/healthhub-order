import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, ClipboardList, Package, Search } from "lucide-react";
import { Screen } from "@/components/app-bar";
import { TabBar } from "@/components/tab-bar";
import { LocationCard, ProfilePill } from "@/components/home-widgets";
import { CategoryArt } from "@/components/illustrations";
import { categories } from "@/data/mock";

export const Route = createFileRoute("/medicines")({
  head: () => ({
    meta: [
      { title: "Order medicine — MediOrder" },
      {
        name: "description",
        content: "Browse medicine categories and search by brand or generic name.",
      },
      { property: "og:title", content: "Order medicine — MediOrder" },
      {
        property: "og:description",
        content: "Browse medicine categories and search by brand or generic name.",
      },
    ],
  }),
  component: MedicinesHub,
});

function MedicinesHub() {
  const navigate = useNavigate();

  return (
    <>
      <Screen className="space-y-3 pt-4">
        <ProfilePill />
        <LocationCard />

        <h2 className="pt-2 text-center font-display text-[26px] leading-[34px] font-bold text-text">
          Order Medicine
        </h2>

        <button
          type="button"
          onClick={() => navigate({ to: "/search" })}
          className="press flex h-13 w-full items-center gap-3 rounded-btn border border-border bg-surface px-4 text-left"
          style={{ height: 52, boxShadow: "var(--shadow-card)" }}
        >
          <Search size={20} strokeWidth={1.75} className="text-text-muted" />
          <span className="text-[14px] text-text-muted">Search medicine / generic</span>
        </button>

        <h3 className="pt-2 font-display text-[15px] leading-[22px] font-semibold text-text">
          Shop by Categories
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="press flex h-[78px] items-center gap-3 rounded-card border border-border bg-surface px-3"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-400">
                <CategoryArt icon={c.icon} className="size-5" />
              </span>
              <span className="text-[14px] leading-5 font-medium text-text">{c.name}</span>
            </Link>
          ))}
        </div>

        <Link
          to="/orders"
          className="press flex h-14 items-center gap-3 rounded-card border border-border bg-surface px-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary-400">
            <Package size={20} strokeWidth={1.75} />
          </span>
          <span className="flex-1 text-[15px] font-medium text-text">My Orders</span>
          <ChevronRight size={20} strokeWidth={1.75} className="text-text-muted" />
        </Link>

        <Link
          to="/refill"
          className="press flex h-14 items-center gap-3 rounded-card border border-border bg-surface px-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <span className="flex size-10 items-center justify-center rounded-full bg-primary-50 text-primary-400">
            <ClipboardList size={20} strokeWidth={1.75} />
          </span>
          <span className="flex-1 text-[15px] font-medium text-text">Refill Orders</span>
          <ChevronRight size={20} strokeWidth={1.75} className="text-text-muted" />
        </Link>
      </Screen>
      <TabBar />
    </>
  );
}
