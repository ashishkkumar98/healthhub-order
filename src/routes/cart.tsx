import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { AppBar, Screen } from "@/components/app-bar";
import { BlisterPackArt, BottleArt, EmptyBagArt } from "@/components/illustrations";
import { useCart } from "@/context/CartContext";
import { pharmacyName } from "@/data/mock";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Shopping cart — MediOrder" },
      { name: "description", content: "Review your medicines, quantities and order total." },
      { property: "og:title", content: "Shopping cart — MediOrder" },
      {
        property: "og:description",
        content: "Review your medicines, quantities and order total.",
      },
    ],
  }),
  component: CartScreen,
});

function CartScreen() {
  const { items, setQty, subtotal, discount, delivery, grandTotal } = useCart();
  const navigate = useNavigate();

  return (
    <>
      <AppBar title="Shopping Cart" />
      {items.length === 0 ? (
        <Screen className="flex flex-col items-center justify-center gap-4 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-primary-50 text-primary-400">
            <EmptyBagArt className="size-11" />
          </span>
          <p className="font-display text-[17px] font-semibold text-text">Your cart is empty</p>
          <Link
            to="/medicines"
            className="press flex h-11 items-center justify-center rounded-btn bg-primary-900 px-6 text-[15px] font-semibold text-white"
          >
            Browse medicines
          </Link>
        </Screen>
      ) : (
        <>
          <Screen className="space-y-3">
            {items.map((item, idx) => (
              <article
                key={item.id}
                className="flex gap-3 rounded-card border border-border bg-surface p-4"
                style={{ boxShadow: "var(--shadow-card)" }}
              >
                <span className="flex size-[72px] shrink-0 items-center justify-center rounded-[14px] bg-primary-50 text-primary-400">
                  {idx % 2 === 0 ? (
                    <BlisterPackArt className="size-11" />
                  ) : (
                    <BottleArt className="size-11" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-[17px] leading-6 font-semibold text-text">
                    {item.name}
                  </h3>
                  <p className="text-[12px] leading-4 text-text-muted">
                    {pharmacyName(item.pharmacyId)}
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div className="flex h-10 items-center rounded-full border border-border">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() => setQty(item.id, item.qty - 1)}
                        className="press flex size-10 items-center justify-center rounded-full text-text"
                      >
                        <Minus size={16} strokeWidth={2} />
                      </button>
                      <span className="min-w-8 border-x border-border text-center text-[15px] font-semibold text-text tabular">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => setQty(item.id, item.qty + 1)}
                        className="press flex size-10 items-center justify-center rounded-full text-text"
                      >
                        <Plus size={16} strokeWidth={2} />
                      </button>
                    </div>
                    <span className="text-[17px] leading-6 font-bold text-text tabular">
                      {formatINR(Math.round(item.price * item.qty))}
                    </span>
                  </div>
                </div>
              </article>
            ))}

            <div
              className="space-y-2 rounded-card border border-border bg-surface p-4"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <SummaryRow label="Subtotal" value={formatINR(subtotal)} />
              <SummaryRow label="Discount" value={`-${formatINR(discount)}`} />
              <SummaryRow label="Delivery" value={formatINR(delivery)} />
              <div className="my-2 h-px bg-border" />
              <div className="flex items-center justify-between">
                <span className="font-display text-[17px] font-semibold text-text">
                  Grand Total
                </span>
                <span className="font-display text-[20px] font-bold text-text tabular">
                  {formatINR(grandTotal)}
                </span>
              </div>
            </div>
          </Screen>

          <div className="shrink-0 px-4 pt-2 pb-5">
            <button
              type="button"
              onClick={() => navigate({ to: "/prescription" })}
              className="press flex h-[52px] w-full items-center justify-center rounded-btn bg-primary-900 text-[15px] font-semibold text-white"
            >
              Proceed to checkout
            </button>
          </div>
        </>
      )}
    </>
  );
}

export function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[14px]">
      <span className="text-text-muted">{label}</span>
      <span className="text-text tabular">{value}</span>
    </div>
  );
}
