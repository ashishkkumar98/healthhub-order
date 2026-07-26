import { Link } from "@tanstack/react-router";
import { Building2, ShoppingCart, ChevronRight, Plus } from "lucide-react";
import { formatINR } from "@/lib/format";
import { pharmacyName, type Listing } from "@/data/mock";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

export function StockLabel({ stock }: { stock: Listing["stock"] }) {
  if (stock === "in_stock")
    return <span className="text-[12px] leading-4 text-success">In Stock</span>;
  if (stock === "low_stock")
    return <span className="text-[12px] leading-4 text-warn">Low Stock</span>;
  return <span className="text-[12px] leading-4 text-text-muted">Out of Stock</span>;
}

export function AddButton({ listing }: { listing: Listing }) {
  const { addItem } = useCart();
  return (
    <button
      type="button"
      onClick={() => {
        addItem({
          id: listing.id,
          name: listing.name,
          pharmacyId: listing.pharmacyId,
          price: listing.price,
        });
        toast.success("Added to cart");
      }}
      className="press flex h-9 min-w-[84px] items-center justify-center gap-1 rounded-[10px] border border-border bg-surface px-3 text-[14px] font-semibold text-primary-900"
    >
      <Plus size={16} strokeWidth={2} /> Add
    </button>
  );
}

export function SearchResultCard({ listing }: { listing: Listing }) {
  return (
    <article
      className="rounded-card border border-border bg-surface p-4"
      style={{ boxShadow: "var(--shadow-card)" }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-display text-[16px] leading-[22px] font-semibold text-text">
            {listing.name}
          </h3>
          <p className="text-[12px] leading-4 text-text-muted">Generic: {listing.generic}</p>
        </div>
        <StockLabel stock={listing.stock} />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-lg border border-border text-primary-400">
          <Building2 size={16} strokeWidth={1.75} />
        </span>
        <span className="text-[13px] text-text-muted">{pharmacyName(listing.pharmacyId)}</span>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-[17px] leading-6 font-bold text-text tabular">
          {formatINR(listing.price)}
        </span>
        <AddButton listing={listing} />
      </div>
    </article>
  );
}

export function StickyCartBar() {
  const { count } = useCart();
  if (count === 0) return null;
  return (
    <Link
      to="/cart"
      className="press flex h-16 shrink-0 items-center justify-center gap-3 border-t border-border bg-surface px-4 text-[15px] font-semibold text-text"
      style={{ boxShadow: "var(--shadow-bar)" }}
    >
      <ShoppingCart size={20} strokeWidth={1.75} />
      <span>View Cart ({count})</span>
      <ChevronRight size={20} strokeWidth={1.75} className="ml-auto text-text-muted" />
    </Link>
  );
}
