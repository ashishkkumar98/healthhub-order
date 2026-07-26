import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, ChevronRight, ClipboardList, Clock, PackageCheck } from "lucide-react";
import { AppBar, Screen } from "@/components/app-bar";
import { TabBar } from "@/components/tab-bar";
import { orders } from "@/data/mock";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/orders/")({
  head: () => ({
    meta: [
      { title: "My orders — MediOrder" },
      {
        name: "description",
        content: "Track and manage all your medicine orders in one place.",
      },
      { property: "og:title", content: "My orders — MediOrder" },
      {
        property: "og:description",
        content: "Track and manage all your medicine orders in one place.",
      },
    ],
  }),
  component: OrdersScreen,
});

function OrdersScreen() {
  return (
    <>
      <AppBar title="My Orders" left="menu" showCart />
      <Screen className="space-y-3">
        <p className="text-[13px] leading-5 text-text-muted">
          Track and manage all your medicine orders in one place.
        </p>

        {orders.length === 0 ? (
          <p className="py-16 text-center text-[14px] text-text-muted">No orders yet.</p>
        ) : (
          orders.map((o) => (
            <article
              key={o.id}
              className="rounded-card border border-border bg-surface"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="flex items-start gap-3 p-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-400">
                  {o.status === "delivered" ? (
                    <PackageCheck size={20} strokeWidth={1.75} />
                  ) : (
                    <ClipboardList size={20} strokeWidth={1.75} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-[17px] leading-6 font-semibold text-text tabular">
                    {o.number}
                  </h2>
                  <p className="text-[12px] leading-4 text-text-muted">
                    Order placed on {o.placedOn}
                  </p>
                  <p className="mt-2 text-[17px] leading-6 font-bold text-text tabular">
                    {formatINR(o.amount)}
                  </p>
                </div>
                {o.status === "delivered" ? (
                  <span className="flex items-center gap-1 rounded-full bg-tint-mint px-3 py-1.5 text-[12px] font-medium text-success">
                    <CheckCircle2 size={14} strokeWidth={2} /> Delivered
                  </span>
                ) : (
                  <span className="flex items-center gap-1 rounded-full bg-tint-amber px-3 py-1.5 text-[12px] font-medium text-warn">
                    <Clock size={14} strokeWidth={2} /> Processing
                  </span>
                )}
              </div>
              <div className="h-px bg-border" />
              <Link
                to="/orders/$id"
                params={{ id: o.id }}
                className="press flex h-12 items-center px-4 text-[14px] font-semibold text-text"
              >
                View details
                <ChevronRight size={18} strokeWidth={1.75} className="ml-auto text-text-muted" />
              </Link>
            </article>
          ))
        )}
      </Screen>
      <TabBar />
    </>
  );
}
