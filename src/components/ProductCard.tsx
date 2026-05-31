import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { toast } from "sonner";

import type { Product } from "@/data/products";
import { useStore } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { cn } from "@/lib/utils";
import { RatingStars } from "@/components/RatingStars";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wished = isWishlisted(product.id);
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
      : 0;
  const outOfStock = product.stock <= 0;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart({
      id: product.id,
      name: product.name,
      image: product.image,
      price: product.price,
      size: product.sizes[0],
      color: product.colors[0],
    });
    toast.success("Added to cart", { description: product.name });
  };

  const handleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWishlist(product.id);
  };

  return (
    <Link
      to="/product/$id"
      params={{ id: product.id }}
      className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-shadow duration-300 hover:shadow-xl"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={800}
          height={1000}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground">
              -{discount}%
            </span>
          )}
          {product.newArrival && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">
              New
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleWish}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-background/80 backdrop-blur transition-colors hover:bg-background"
        >
          <Heart
            width={17}
            height={17}
            className={cn(wished ? "fill-destructive text-destructive" : "text-foreground")}
          />
        </button>
        {outOfStock && (
          <div className="absolute inset-0 grid place-items-center bg-background/55">
            <span className="rounded-full bg-foreground px-3 py-1 text-xs font-semibold text-background">
              Out of Stock
            </span>
          </div>
        )}
        <button
          type="button"
          onClick={handleAdd}
          disabled={outOfStock}
          className="absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 rounded-md bg-primary py-2.5 text-sm font-semibold text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 disabled:pointer-events-none"
        >
          <ShoppingBag width={16} height={16} />
          Add to Cart
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <RatingStars rating={product.rating} count={product.reviewCount} />
        <h3 className="line-clamp-1 text-sm font-semibold text-foreground">{product.name}</h3>
        <div className="mt-auto flex items-center gap-2 pt-1">
          <span className="text-base font-bold text-foreground">{formatPKR(product.price)}</span>
          {product.oldPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPKR(product.oldPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
