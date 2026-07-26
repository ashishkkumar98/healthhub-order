import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  Bike,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Home,
  Hospital,
  Receipt,
} from "lucide-react";
import { useState } from "react";
import { AppBar, Screen } from "@/components/app-bar";
import { SummaryRow } from "@/routes/cart";
import { orders, type Order, type OrderSeller } from "@/data/mock";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/orders/$id")({
  loader: ({ params }): { order: Order } => {
    const order = orders.find((o) => o.id === params.id);
    if (!order) throw notFound();
    return { order };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return { meta: [{ title: "Order — MediOrder" }, { name: "robots", content: "noindex" }] };
    const title = `Order ${loaderData.order.number} — MediOrder`;
    const description = `Track order ${loaderData.order.number} across ${loaderData.order.sellers.length} pharmacy sellers.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: OrderDetail,
});

function SellerCard({ seller }: { seller: OrderSeller }) {
  return (
    <article
      className="rounded-card border border-border bg-surface p-4"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex items-center gap-3">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-50 text-primary-400">
          <Hospital size={20} strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-display text-[16px] leading-[22px] font-semibold text-text">
            {seller.sellerLabel}
          </h2>
          <p className="text-[12px] leading-4 text-text-muted">{seller.pharmacyName}</p>
        </div>
        <span className="flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-[12px] font-medium text-text">
          <CheckCircle2 size={14} strokeWidth={2} /> {seller.status}
        </span>
      </div>

      <div className="mt-5 flex items-start">
        {seller.timeline.map((node, i) => (
          <div key={node.stage} className="flex min-w-0 flex-1 flex-col items-center">
            <div className="flex w-full items-center">
              <span
                className={`h-0.5 flex-1 ${i === 0 ? "opacity-0" : ""} ${
                  node.complete
                    ? "bg-primary-900"
                    : "border-t-2 border-dashed border-text-muted bg-transparent"
                }`}
              />
              <span
                className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
                  node.complete
                    ? "bg-primary-900 text-white"
                    : "border-2 border-dashed border-text-muted text-text-muted"
                }`}
              >
                {node.complete ? (
                  node.stage === "out_for_delivery" ? (
                    <Bike size={16} strokeWidth={2} />
                  ) : (
                    <Check size={16} strokeWidth={2.5} />
                  )
                ) : (
                  <Clock size={16} strokeWidth={2} />
                )}
              </span>
              <span
                className={`h-0.5 flex-1 ${i === seller.timeline.length - 1 ? "opacity-0" : ""} ${
                  seller.timeline[i + 1]?.complete
                    ? "bg-primary-900"
                    : "border-t-2 border-dashed border-text-muted bg-transparent"
                }`}
              />
            </div>
            <p className="mt-2 text-center font-display text-[12px] leading-4 font-semibold text-text">
              {node.label}
            </p>
            <p className="text-center text-[11px] leading-4 text-text-muted tabular">
              {node.timestamp ?? "—"}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

function OrderDetail() {
  const { order } = Route.useLoaderData() as { order: Order };
  const [open, setOpen] = useState(false);

  return (
    <>
      <AppBar title={`Order #${order.id}`} />
      <Screen className="space-y-3">
        <p className="text-center text-[12px] text-text-muted">
          Order placed on {order.placedOn} · {order.sellers.length} sellers
        </p>

        {order.sellers.map((s) => (
          <SellerCard key={s.sellerLabel} seller={s} />
        ))}

        <section
          className="rounded-card border border-border bg-surface p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="press flex w-full items-center gap-3 text-left"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-50 text-primary-400">
              <Receipt size={20} strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-display text-[15px] font-semibold text-text">
                Grand Total
              </span>
              <span className="block text-[12px] text-text-muted">Inclusive of all taxes</span>
            </span>
            <span className="font-display text-[20px] font-bold text-text tabular">
              {formatINR(order.amount)}
            </span>
            <ChevronDown
              size={20}
              strokeWidth={1.75}
              className={`text-text-muted transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
          {open && (
            <div className="mt-3 space-y-2 border-t border-border pt-3">
              <SummaryRow label="Subtotal" value={formatINR(order.subtotal)} />
              <SummaryRow label="Discount" value={`-${formatINR(order.discount)}`} />
              <SummaryRow label="Delivery" value={formatINR(order.delivery)} />
            </div>
          )}
        </section>
      </Screen>

      <div className="shrink-0 px-4 pt-2 pb-5">
        <Link
          to="/"
          className="press flex h-[52px] w-full items-center justify-center gap-2 rounded-btn bg-primary-900 text-[15px] font-semibold text-white"
        >
          <Home size={18} strokeWidth={1.75} /> Back to home
        </Link>
      </div>
    </>
  );
}
