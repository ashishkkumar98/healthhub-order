import { Link, useRouter } from "@tanstack/react-router";
import { ChevronLeft, Menu, ShoppingCart } from "lucide-react";
import type { ReactNode } from "react";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

export function AppBar({
  title,
  left = "back",
  showCart = false,
}: {
  title: string;
  left?: "back" | "menu" | "none";
  showCart?: boolean;
}) {
  const router = useRouter();
  const { count } = useCart();

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 px-4">
      <div className="flex w-11 justify-start">
        {left === "back" && (
          <button
            type="button"
            aria-label="Go back"
            onClick={() => router.history.back()}
            className="press flex size-11 items-center justify-center rounded-full text-text"
          >
            <ChevronLeft size={22} strokeWidth={1.75} />
          </button>
        )}
        {left === "menu" && (
          <button
            type="button"
            aria-label="Open menu"
            className="press flex size-11 items-center justify-center rounded-full text-text"
          >
            <Menu size={22} strokeWidth={1.75} />
          </button>
        )}
      </div>
      <h1 className="flex-1 text-center font-display text-[20px] leading-7 font-semibold text-text">
        {title}
      </h1>
      <div className="flex w-11 justify-end">
        {showCart ? <CartIconLink count={count} /> : null}
      </div>
    </header>
  );
}

export function CartIconLink({ count }: { count: number }) {
  return (
    <Link
      to="/cart"
      aria-label={`Cart, ${count} items`}
      className="press relative flex size-11 items-center justify-center rounded-full text-text"
    >
      <ShoppingCart size={22} strokeWidth={1.75} />
      {count > 0 && (
        <span className="absolute top-1 right-0 flex min-w-[18px] items-center justify-center rounded-full bg-primary-900 px-1 text-[11px] leading-[18px] font-semibold text-white tabular">
          {count}
        </span>
      )}
    </Link>
  );
}

export function Screen({
  children,
  className,
  padBottom,
}: {
  children: ReactNode;
  className?: string;
  padBottom?: number;
}) {
  return (
    <div
      className={cn("screen-enter flex-1 overflow-y-auto px-4", className)}
      style={{ paddingBottom: padBottom ?? 24 }}
    >
      {children}
    </div>
  );
}
