import { createFileRoute, notFound } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { AppBar, Screen } from "@/components/app-bar";
import { AddButton, StickyCartBar, StockLabel } from "@/components/medicine-cards";
import { BlisterPackArt } from "@/components/illustrations";
import { categories, medicines, pharmacyName } from "@/data/mock";
import { formatINR } from "@/lib/format";

export const Route = createFileRoute("/category/$slug")({
  loader: ({ params }) => {
    const category = categories.find((c) => c.slug === params.slug);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return {
        meta: [{ title: "Category — MediOrder" }, { name: "robots", content: "noindex" }],
      };
    const title = `${loaderData.category.name} medicines — MediOrder`;
    const description = `Compare ${loaderData.category.name.toLowerCase()} medicines and prices from nearby pharmacies.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  component: CategoryScreen,
});

function CategoryScreen() {
  const { category } = Route.useLoaderData();
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines
      .filter((m) => m.categorySlug === category.slug)
      .filter((m) => !q || m.name.toLowerCase().includes(q) || m.generic.toLowerCase().includes(q));
  }, [category.slug, query]);

  return (
    <>
      <AppBar title={category.name} showCart />
      <Screen className="space-y-3">
        <div
          className="flex items-center gap-3 rounded-btn border border-border bg-surface px-4"
          style={{ height: 52 }}
        >
          <Search size={20} strokeWidth={1.75} className="text-text-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={`Search ${category.name} medicines`}
            placeholder="Search medicines"
            className="flex-1 bg-transparent text-[15px] text-text outline-none placeholder:text-text-muted"
          />
        </div>

        {items.length === 0 ? (
          <p className="py-16 text-center text-[14px] text-text-muted">
            No medicines in this category yet.
          </p>
        ) : (
          items.map((m) => (
            <article
              key={m.id}
              className="flex gap-3 rounded-card border border-border bg-surface p-4"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <span className="flex size-[72px] shrink-0 items-center justify-center rounded-[14px] bg-primary-50 text-primary-400">
                <BlisterPackArt className="size-11" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-[17px] leading-6 font-semibold text-text">
                    {m.name}
                  </h3>
                  <StockLabel stock={m.stock} />
                </div>
                <p className="text-[12px] leading-4 text-text-muted">Generic: {m.generic}</p>
                <p className="text-[12px] leading-4 text-text-muted">
                  {pharmacyName(m.pharmacyId)}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[17px] leading-6 font-bold text-text tabular">
                    {formatINR(m.price)}
                  </span>
                  <AddButton listing={m} />
                </div>
              </div>
            </article>
          ))
        )}
      </Screen>
      <StickyCartBar />
    </>
  );
}
