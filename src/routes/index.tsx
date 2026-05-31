import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, BadgePercent } from "lucide-react";

import heroImg from "@/assets/hero.jpg";
import { categories } from "@/data/categories";
import { featuredProducts, newArrivals, bestSellers } from "@/data/products";
import { testimonials } from "@/data/testimonials";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { RatingStars } from "@/components/RatingStars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Express — Fashion Delivered To Your Door" },
      {
        name: "description",
        content:
          "Shop premium men's & women's clothing, shirts, trousers, bags and accessories at Express. Cash on Delivery across Pakistan.",
      },
      { property: "og:title", content: "Express — Fashion Delivered To Your Door" },
      {
        property: "og:description",
        content: "Premium garments, bags and accessories with Cash on Delivery nationwide.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-8 py-12 md:grid-cols-2 md:py-20">
          <div className="order-2 md:order-1">
            <span className="inline-block rounded-full border border-accent/50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              New Season 2026
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Fashion Delivered <span className="text-accent">To Your Door</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-primary-foreground/70">
              Premium garments, bags and accessories for men & women. Pay with Cash on Delivery —
              shop the looks you love, risk free.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/category/$slug"
                params={{ slug: "men" }}
                className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
              >
                Shop Men <ArrowRight width={16} height={16} />
              </Link>
              <Link
                to="/category/$slug"
                params={{ slug: "women" }}
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                Shop Women
              </Link>
              <Link
                to="/category/$slug"
                params={{ slug: "bags" }}
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold transition-colors hover:bg-primary-foreground hover:text-primary"
              >
                Shop Bags
              </Link>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src={heroImg}
              alt="Express premium fashion models in elegant black outfits"
              width={1600}
              height={1000}
              className="aspect-[4/3] w-full rounded-xl object-cover md:aspect-[5/4]"
            />
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-border bg-secondary">
        <div className="container-px mx-auto grid max-w-7xl grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {[
            { icon: Truck, title: "Fast Delivery", text: "Nationwide shipping" },
            { icon: BadgePercent, title: "Cash on Delivery", text: "Pay when it arrives" },
            { icon: RotateCcw, title: "Easy Returns", text: "7-day return policy" },
            { icon: ShieldCheck, title: "Secure Shopping", text: "Trusted by thousands" },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                <f.icon width={20} height={20} />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="container-px mx-auto max-w-7xl py-14">
        <SectionHeading eyebrow="Browse" title="Shop by Category" className="text-center items-center" />
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group relative overflow-hidden rounded-lg"
            >
              <div className="aspect-square overflow-hidden bg-secondary">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
              <span className="absolute bottom-3 left-3 font-display text-lg font-bold text-primary-foreground">
                {c.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="container-px mx-auto max-w-7xl py-6">
        <div className="flex items-end justify-between">
          <SectionHeading eyebrow="Handpicked" title="Featured Products" />
          <Link
            to="/shop"
            className="hidden items-center gap-1 text-sm font-semibold text-foreground hover:text-accent md:flex"
          >
            View all <ArrowRight width={15} height={15} />
          </Link>
        </div>
        <div className="mt-8">
          <ProductGrid products={featuredProducts.slice(0, 8)} />
        </div>
      </section>

      {/* New Arrivals carousel */}
      <section className="container-px mx-auto max-w-7xl py-14">
        <SectionHeading eyebrow="Just In" title="New Arrivals" />
        <div className="mt-8 -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
          {newArrivals.map((p) => (
            <div key={p.id} className="w-44 shrink-0 snap-start md:w-56">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-secondary py-14">
        <div className="container-px mx-auto max-w-7xl">
          <SectionHeading eyebrow="Most Loved" title="Best Sellers" />
          <div className="mt-8">
            <ProductGrid products={bestSellers.slice(0, 8)} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="container-px mx-auto max-w-7xl py-14">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
          className="items-center text-center"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-lg border border-border bg-card p-6">
              <RatingStars rating={t.rating} />
              <blockquote className="mt-3 text-sm text-foreground/80">“{t.text}”</blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-foreground">
                {t.name}
                <span className="font-normal text-muted-foreground"> · {t.city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container-px mx-auto max-w-7xl pb-14">
        <div className="overflow-hidden rounded-2xl bg-primary px-8 py-12 text-center text-primary-foreground md:py-16">
          <h2 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">
            Ready to refresh your wardrobe?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-primary-foreground/70">
            Explore the full collection and order today — Cash on Delivery, no card needed.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition-transform hover:scale-[1.03]"
          >
            Shop the Collection <ArrowRight width={16} height={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
