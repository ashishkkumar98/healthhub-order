import { createFileRoute, Link } from "@tanstack/react-router";
import { Screen } from "@/components/app-bar";

export const Route = createFileRoute("/order-success")({
  head: () => ({
    meta: [
      { title: "Order placed — MediOrder" },
      { name: "description", content: "Your medicine order has been placed successfully." },
      { property: "og:title", content: "Order placed — MediOrder" },
      {
        property: "og:description",
        content: "Your medicine order has been placed successfully.",
      },
    ],
  }),
  component: OrderSuccess,
});

function OrderSuccess() {
  return (
    <>
      <Screen className="flex flex-col items-center justify-center gap-5 pt-14 text-center">
        <span className="flex size-28 items-center justify-center rounded-full border-2 border-primary-900">
          <svg viewBox="0 0 48 48" className="size-14" aria-hidden="true">
            <path
              d="M12 25.5 20.5 34 36 16"
              fill="none"
              stroke="var(--primary-900)"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="draw-check"
            />
          </svg>
        </span>
        <h1 className="font-display text-[22px] leading-7 font-bold text-text">
          Order placed successfully
        </h1>
        <div
          className="fade-up-delayed w-full rounded-card border border-border bg-surface p-4 text-left"
          style={{ boxShadow: "var(--shadow-card)" }}
        >
          <p className="text-[12px] text-text-muted">Order no</p>
          <p className="font-display text-[20px] font-bold text-text tabular">ORD250001</p>
        </div>
      </Screen>

      <div className="shrink-0 space-y-3 px-4 pt-2 pb-5">
        <Link
          to="/orders/$id"
          params={{ id: "250001" }}
          className="press flex h-[52px] w-full items-center justify-center rounded-btn bg-primary-900 text-[15px] font-semibold text-white"
        >
          Track order
        </Link>
        <Link
          to="/"
          replace
          className="press block text-center text-[13px] font-medium text-primary-700"
        >
          Back to home
        </Link>
      </div>
    </>
  );
}
