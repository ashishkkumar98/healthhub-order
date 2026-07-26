import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Banknote, ChevronRight, CreditCard, Home, Smartphone } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { AppBar, Screen } from "@/components/app-bar";
import { SummaryRow } from "@/routes/cart";
import { useCart } from "@/context/CartContext";
import { deliveryAddress } from "@/data/mock";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — MediOrder" },
      {
        name: "description",
        content: "Confirm your delivery address, payment method and order total.",
      },
      { property: "og:title", content: "Checkout — MediOrder" },
      {
        property: "og:description",
        content: "Confirm your delivery address, payment method and order total.",
      },
    ],
  }),
  component: CheckoutScreen,
});

const methods = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "cod", label: "Cash on delivery (COD)", icon: Banknote },
];

function CheckoutScreen() {
  const navigate = useNavigate();
  const { subtotal, discount, delivery, grandTotal } = useCart();
  const [method, setMethod] = useState("upi");

  return (
    <>
      <AppBar title="Checkout" />
      <Screen className="space-y-3">
        <section
          className="rounded-card border border-border bg-surface p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <h2 className="font-display text-[15px] font-semibold text-text">Delivery address</h2>
          <button
            type="button"
            onClick={() => toast("Address picker — mock only")}
            className="press mt-3 flex w-full items-start gap-3 text-left"
          >
            <span className="flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-50 text-primary-400">
              <Home size={20} strokeWidth={1.75} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold text-text">
                {deliveryAddress.label}
              </span>
              <span className="mt-1 block text-[13px] leading-5 text-text-muted">
                {deliveryAddress.line}
              </span>
              <span className="mt-1 block text-[13px] text-text-muted tabular">
                {deliveryAddress.phone}
              </span>
            </span>
            <ChevronRight size={20} strokeWidth={1.75} className="mt-3 text-text-muted" />
          </button>
        </section>

        <section
          className="rounded-card border border-border bg-surface p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <h2 className="font-display text-[15px] font-semibold text-text">Payment method</h2>
          <div className="mt-2">
            {methods.map((m, i) => (
              <label
                key={m.id}
                className={`flex cursor-pointer items-center gap-3 py-3 ${i ? "border-t border-border" : ""}`}
              >
                <input
                  type="radio"
                  name="payment"
                  value={m.id}
                  checked={method === m.id}
                  onChange={() => setMethod(m.id)}
                  className="sr-only"
                />
                <span
                  className={`flex size-5 items-center justify-center rounded-full border-2 ${
                    method === m.id ? "border-primary-900" : "border-border"
                  }`}
                >
                  {method === m.id && <span className="size-2.5 rounded-full bg-primary-900" />}
                </span>
                <span className="flex size-10 items-center justify-center rounded-[12px] bg-primary-50 text-primary-400">
                  <m.icon size={20} strokeWidth={1.75} />
                </span>
                <span className="text-[15px] text-text">{m.label}</span>
              </label>
            ))}
          </div>
        </section>

        <section
          className="space-y-2 rounded-card border border-border bg-surface p-4"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <h2 className="font-display text-[15px] font-semibold text-text">Order summary</h2>
          <SummaryRow label="Subtotal" value={formatINR(subtotal)} />
          <SummaryRow label="Discount" value={`-${formatINR(discount)}`} />
          <SummaryRow label="Delivery" value={formatINR(delivery)} />
          <div className="my-2 h-px bg-border" />
          <div className="flex items-center justify-between">
            <span className="font-display text-[17px] font-semibold text-text">Grand Total</span>
            <span className="font-display text-[20px] font-bold text-text tabular">
              {formatINR(grandTotal)}
            </span>
          </div>
        </section>
      </Screen>

      <div className="shrink-0 px-4 pt-2 pb-5">
        <button
          type="button"
          onClick={() => navigate({ to: "/order-success", replace: true })}
          className="press flex h-[52px] w-full items-center justify-center rounded-btn bg-primary-900 text-[15px] font-semibold text-white"
        >
          Place order
        </button>
      </div>
    </>
  );
}
