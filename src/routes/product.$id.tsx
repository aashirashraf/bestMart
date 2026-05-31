import { useState } from "react";
import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Heart, Minus, Plus, ShoppingBag, Truck, RotateCcw, BadgePercent } from "lucide-react";
import { toast } from "sonner";

import { getProduct, getRelated } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { RatingStars } from "@/components/RatingStars";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/product/$id")({
  head: ({ params }) => {
    const p = getProduct(params.id);
    return {
      meta: [
        { title: p ? `${p.name} — Express` : "Product — Express" },
        { name: "description", content: p?.description ?? "Express product" },
        { property: "og:title", content: p?.name ?? "Express" },
        { property: "og:image", content: p?.image ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  component: ProductPage,
  notFoundComponent: () => (
    <div className="container-px mx-auto max-w-7xl py-20 text-center">
      <h1 className="font-display text-2xl font-bold">Product not found</h1>
      <Link to="/shop" className="mt-4 inline-block text-accent underline">
        Back to shop
      </Link>
    </div>
  ),
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImg, setActiveImg] = useState(product.image);
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  const wished = isWishlisted(product.id);
  const outOfStock = product.stock <= 0;
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;
  const related = getRelated(product);

  const handleAdd = () => {
    if (outOfStock) return;
    addToCart(
      { id: product.id, name: product.name, image: product.image, price: product.price, size, color },
      qty,
    );
    toast.success("Added to cart", { description: `${product.name} · ${size} · ${color}` });
  };

  return (
    <div className="container-px mx-auto max-w-7xl py-8">
      <nav className="mb-6 text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground">
          Home
        </Link>{" "}
        / <Link to="/shop" className="hover:text-foreground">Shop</Link> /{" "}
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-xl bg-secondary">
            <img
              src={activeImg}
              alt={product.name}
              width={800}
              height={1000}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img: string) => (
                <button
                  key={img}
                  onClick={() => setActiveImg(img)}
                  className={cn(
                    "h-20 w-16 overflow-hidden rounded-md border-2",
                    activeImg === img ? "border-accent" : "border-border",
                  )}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight">{product.name}</h1>
          <div className="mt-3">
            <RatingStars rating={product.rating} count={product.reviewCount} />
          </div>
          <div className="mt-4 flex items-center gap-3">
            <span className="text-2xl font-bold">{formatPKR(product.price)}</span>
            {product.oldPrice && (
              <span className="text-lg text-muted-foreground line-through">
                {formatPKR(product.oldPrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-bold text-accent-foreground">
                -{discount}%
              </span>
            )}
          </div>
          <p className="mt-5 text-sm leading-relaxed text-foreground/80">{product.description}</p>

          <div className="mt-6">
            <p className="text-sm font-semibold">
              Size: <span className="text-muted-foreground">{size}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.sizes.map((s: string) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cn(
                    "min-w-11 rounded-md border px-3 py-2 text-sm font-medium",
                    size === s ? "border-foreground bg-foreground text-background" : "border-border",
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="text-sm font-semibold">
              Color: <span className="text-muted-foreground">{color}</span>
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((c: string) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={cn(
                    "rounded-md border px-3 py-2 text-sm font-medium",
                    color === c ? "border-accent bg-accent text-accent-foreground" : "border-border",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-md border border-border">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2.5" aria-label="Decrease">
                <Minus width={16} height={16} />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-2.5" aria-label="Increase">
                <Plus width={16} height={16} />
              </button>
            </div>
            <span className={cn("text-sm font-medium", outOfStock ? "text-destructive" : "text-success")}>
              {outOfStock ? "Out of stock" : `In stock (${product.stock})`}
            </span>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={handleAdd}
              disabled={outOfStock}
              className="flex flex-1 items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <ShoppingBag width={18} height={18} /> Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
              className="grid w-14 place-items-center rounded-md border border-border"
            >
              <Heart
                width={20}
                height={20}
                className={wished ? "fill-destructive text-destructive" : ""}
              />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-6 text-center">
            {[
              { icon: Truck, label: "Fast delivery" },
              { icon: BadgePercent, label: "Cash on Delivery" },
              { icon: RotateCcw, label: "Easy returns" },
            ].map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
                <f.icon width={20} height={20} className="text-accent" />
                {f.label}
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <SectionHeading eyebrow="You may also like" title="Related Products" />
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
