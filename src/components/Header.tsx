import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, Heart, User, X } from "lucide-react";

import { useStore } from "@/lib/store";
import { categories } from "@/data/categories";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const { cartCount, wishlist } = useStore();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/shop", search: { q: query || undefined } as never });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="hidden bg-primary py-2 text-center text-xs font-medium tracking-wide text-primary-foreground md:block">
        Free delivery on orders over Rs 5,000 · Cash on Delivery available nationwide
      </div>
      <div className="container-px mx-auto flex h-16 max-w-7xl items-center gap-4">
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            className="grid h-10 w-10 place-items-center rounded-md hover:bg-secondary md:hidden"
            aria-label="Open menu"
          >
            <Menu width={22} height={22} />
          </SheetTrigger>
          <SheetContent side="left" className="w-72">
            <SheetHeader>
              <SheetTitle className="font-display text-2xl tracking-tight">EXPRESS</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col">
              <Link
                to="/shop"
                onClick={() => setMenuOpen(false)}
                className="border-b border-border py-3 text-sm font-medium"
              >
                All Products
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-border py-3 text-sm font-medium"
                >
                  {c.name}
                </Link>
              ))}
              <Link
                to="/account"
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium"
              >
                My Account
              </Link>
            </nav>
          </SheetContent>
        </Sheet>

        <Link to="/" className="font-display text-2xl font-extrabold tracking-tight md:text-3xl">
          EXPRESS
        </Link>

        <nav className="ml-6 hidden items-center gap-6 md:flex">
          {categories.map((c) => (
            <Link
              key={c.slug}
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
            >
              {c.name}
            </Link>
          ))}
        </nav>

        <form onSubmit={submitSearch} className="ml-auto hidden max-w-xs flex-1 md:block">
          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2">
            <Search width={16} height={16} className="text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1 md:ml-2">
          <Link
            to="/wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-md hover:bg-secondary"
            aria-label="Wishlist"
          >
            <Heart width={20} height={20} />
            {wishlist.length > 0 && <Badge count={wishlist.length} />}
          </Link>
          <Link
            to="/account"
            className="hidden h-10 w-10 place-items-center rounded-md hover:bg-secondary md:grid"
            aria-label="Account"
          >
            <User width={20} height={20} />
          </Link>
          <Link
            to="/cart"
            className="relative grid h-10 w-10 place-items-center rounded-md hover:bg-secondary"
            aria-label="Cart"
          >
            <ShoppingBag width={20} height={20} />
            {cartCount > 0 && <Badge count={cartCount} />}
          </Link>
        </div>
      </div>
    </header>
  );
}

function Badge({ count }: { count: number }) {
  return (
    <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
      {count}
    </span>
  );
}

export { X, cn };
