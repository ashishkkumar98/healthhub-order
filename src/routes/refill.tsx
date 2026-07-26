import { createFileRoute, Link } from "@tanstack/react-router";
import { RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { AppBar, Screen } from "@/components/app-bar";
import { BottleArt } from "@/components/illustrations";
import { useCart } from "@/context/CartContext";
import { refillItems } from "@/data/mock";

export const Route = createFileRoute("/refill")({
  head: () => ({
    meta: [
      { title: "Refill medicines — MediOrder" },
      { name: "description", content: "Reorder the medicines you buy regularly in one tap." },
      { property: "og:title", content: "Refill medicines — MediOrder" },
      {
        property: "og:description",
        content: "Reorder the medicines you buy regularly in one tap.",
      },
    ],
  }),
  component: RefillScreen,
});

function RefillScreen() {
  const { addItem } = useCart();

  return (
    <>
      <AppBar title="Refill Medicines" />
      <Screen className="space-y-3">
        {refillItems.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <span className="flex size-20 items-center justify-center rounded-full bg-primary-50 text-primary-400">
              <RefreshCw size={24} strokeWidth={1.75} />
            </span>
            <p className="text-[14px] text-text-muted">Nothing to refill yet.</p>
            <Link to="/medicines" className="text-[14px] font-semibold text-primary-700">
              Browse medicines
            </Link>
          </div>
        ) : (
          refillItems.map((item) => (
            <article
              key={item.id}
              className="flex items-center gap-3 rounded-card border border-border bg-surface p-4"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <span className="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-primary-50 text-primary-400">
                <BottleArt className="size-9" />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="font-display text-[17px] leading-6 font-semibold text-text">
                  {item.name}
                </h2>
                <p className="text-[11px] leading-4 text-text-muted">Last ordered</p>
                <p className="text-[13px] leading-5 text-text">{item.lastOrdered}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  addItem({
                    id: item.id,
                    name: item.name,
                    pharmacyId: item.pharmacyId,
                    price: item.price,
                  });
                  toast.success("Added to cart");
                }}
                className="press flex h-9 items-center justify-center rounded-[10px] border border-border bg-surface px-4 text-[14px] font-semibold text-primary-900"
              >
                Reorder
              </button>
            </article>
          ))
        )}
      </Screen>
    </>
  );
}
