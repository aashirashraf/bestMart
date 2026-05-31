import { createFileRoute, notFound } from "@tanstack/react-router";

import { products } from "@/data/products";
import { getCategory } from "@/data/categories";
import { ProductBrowser } from "./shop";

export const Route = createFileRoute("/category/$slug")({
  head: ({ params }) => {
    const cat = getCategory(params.slug);
    const name = cat?.name ?? "Category";
    return {
      meta: [
        { title: `${name} — Express` },
        { name: "description", content: `Shop ${name} at Express. ${cat?.tagline ?? ""}` },
      ],
    };
  },
  loader: ({ params }) => {
    const cat = getCategory(params.slug);
    if (!cat) throw notFound();
    return { cat };
  },
  component: CategoryPage,
  notFoundComponent: () => (
    <div className="container-px mx-auto max-w-7xl py-20 text-center">
      <h1 className="font-display text-2xl font-bold">Category not found</h1>
    </div>
  ),
});

function CategoryPage() {
  const { cat } = Route.useLoaderData();
  const list =
    cat.kind === "gender"
      ? products.filter((p) => p.gender === cat.slug)
      : products.filter((p) => p.type === cat.slug || (cat.slug === "bags" && p.type === "bags"));
  return <ProductBrowser title={cat.name} eyebrow="Category" all={list} />;
}
