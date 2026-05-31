import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SlidersHorizontal } from "lucide-react";

import { products, allColors, allSizes, type Product } from "@/data/products";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";

type Search = { q?: string };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    q: typeof search.q === "string" ? search.q : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop All — Express" },
      {
        name: "description",
        content: "Browse all Express products with filters for category, price, gender, size and color.",
      },
    ],
  }),
  component: ShopPage,
});

const TYPES: { value: Product["type"]; label: string }[] = [
  { value: "shirts", label: "Shirts" },
  { value: "tshirts", label: "T-Shirts" },
  { value: "trousers", label: "Trousers" },
  { value: "pants", label: "Pants" },
  { value: "bags", label: "Bags" },
  { value: "accessories", label: "Accessories" },
];

export function ShopPage() {
  const { q } = Route.useSearch();
  return <ProductBrowser title="All Products" eyebrow="Shop" query={q} all={products} />;
}

export function ProductBrowser({
  title,
  eyebrow,
  query,
  all,
}: {
  title: string;
  eyebrow: string;
  query?: string;
  all: Product[];
}) {
  const [gender, setGender] = useState<string>("all");
  const [types, setTypes] = useState<string[]>([]);
  const [size, setSize] = useState<string>("all");
  const [color, setColor] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sort, setSort] = useState<string>("featured");
  const [showFilters, setShowFilters] = useState(false);

  const toggleType = (t: string) =>
    setTypes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  const filtered = useMemo(() => {
    let list = all.filter((p) => {
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      if (gender !== "all" && p.gender !== gender) return false;
      if (types.length && !types.includes(p.type)) return false;
      if (size !== "all" && !p.sizes.includes(size)) return false;
      if (color !== "all" && !p.colors.includes(color)) return false;
      if (p.price > maxPrice) return false;
      return true;
    });
    if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [all, query, gender, types, size, color, maxPrice, sort]);

  const FilterPanel = (
    <div className="space-y-6">
      <FilterBlock label="Gender">
        <div className="flex flex-wrap gap-2">
          {["all", "men", "women", "unisex"].map((g) => (
            <Chip key={g} active={gender === g} onClick={() => setGender(g)}>
              {g === "all" ? "All" : g[0].toUpperCase() + g.slice(1)}
            </Chip>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock label="Category">
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <Chip key={t.value} active={types.includes(t.value)} onClick={() => toggleType(t.value)}>
              {t.label}
            </Chip>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock label={`Max Price: Rs ${maxPrice.toLocaleString()}`}>
        <input
          type="range"
          min={1000}
          max={10000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[var(--accent)]"
        />
      </FilterBlock>
      <FilterBlock label="Size">
        <div className="flex flex-wrap gap-2">
          <Chip active={size === "all"} onClick={() => setSize("all")}>
            All
          </Chip>
          {allSizes.map((s) => (
            <Chip key={s} active={size === s} onClick={() => setSize(s)}>
              {s}
            </Chip>
          ))}
        </div>
      </FilterBlock>
      <FilterBlock label="Color">
        <div className="flex flex-wrap gap-2">
          <Chip active={color === "all"} onClick={() => setColor("all")}>
            All
          </Chip>
          {allColors.map((c) => (
            <Chip key={c} active={color === c} onClick={() => setColor(c)}>
              {c}
            </Chip>
          ))}
        </div>
      </FilterBlock>
    </div>
  );

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      <SectionHeading eyebrow={eyebrow} title={title} />
      {query && (
        <p className="mt-2 text-sm text-muted-foreground">
          Showing results for “<span className="font-medium text-foreground">{query}</span>”
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          onClick={() => setShowFilters((s) => !s)}
          className="flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium md:hidden"
        >
          <SlidersHorizontal width={16} height={16} /> Filters
        </button>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-sm text-muted-foreground">{filtered.length} items</span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border border-border bg-card px-3 py-2 text-sm"
          >
            <option value="featured">Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      <div className="mt-6 grid gap-8 md:grid-cols-[220px_1fr]">
        <aside className={`${showFilters ? "block" : "hidden"} md:block`}>{FilterPanel}</aside>
        <div>
          <ProductGrid products={filtered} />
        </div>
      </div>
    </div>
  );
}

function FilterBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold text-foreground">{label}</h3>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "border-accent bg-accent text-accent-foreground"
          : "border-border bg-card text-foreground hover:border-foreground/40"
      }`}
    >
      {children}
    </button>
  );
}
