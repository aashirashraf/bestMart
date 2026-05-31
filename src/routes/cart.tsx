import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ShoppingBag, Tag } from "lucide-react";
import { toast } from "sonner";

import { useStore, cartKey } from "@/lib/store";
import { formatPKR } from "@/lib/format";
import { SectionHeading } from "@/components/SectionHeading";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — Express" }] }),
  component: CartPage,
});

const COUPONS: Record<string, number> = { EXPRESS10: 0.1, WELCOME5: 0.05 };

function CartPage() {
  const { cart, updateQty, removeFromCart, cartSubtotal } = useStore();
  const [code, setCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0);

  const shipping = cartSubtotal > 5000 || cartSubtotal === 0 ? 0 : 250;
  const discount = Math.round(cartSubtotal * discountRate);
  const total = cartSubtotal - discount + shipping;

  const applyCoupon = () => {
    const rate = COUPONS[code.trim().toUpperCase()];
    if (rate) {
      setDiscountRate(rate);
      toast.success(`Coupon applied — ${rate * 100}% off`);
    } else {
      setDiscountRate(0);
      toast.error("Invalid coupon code");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container-px mx-auto max-w-3xl py-20 text-center">
        <ShoppingBag width={48} height={48} className="mx-auto text-muted-foreground" />
        <h1 className="mt-4 font-display text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-sm text-muted-foreground">Looks like you haven't added anything yet.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-7xl py-10">
      <SectionHeading eyebrow="Cart" title="Shopping Cart" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          {cart.map((item) => {
            const key = cartKey(item.id, item.size, item.color);
            return (
              <div key={key} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                <Link to="/product/$id" params={{ id: item.id }} className="shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-20 rounded-md object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex justify-between gap-2">
                    <Link to="/product/$id" params={{ id: item.id }} className="text-sm font-semibold">
                      {item.name}
                    </Link>
                    <button onClick={() => removeFromCart(key)} aria-label="Remove">
                      <Trash2 width={17} height={17} className="text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {item.size} · {item.color}
                  </p>
                  <div className="mt-auto flex items-center justify-between pt-2">
                    <div className="flex items-center rounded-md border border-border">
                      <button onClick={() => updateQty(key, item.qty - 1)} className="p-2" aria-label="Decrease">
                        <Minus width={14} height={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.qty}</span>
                      <button onClick={() => updateQty(key, item.qty + 1)} className="p-2" aria-label="Increase">
                        <Plus width={14} height={14} />
                      </button>
                    </div>
                    <span className="text-sm font-bold">{formatPKR(item.price * item.qty)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-lg border border-border bg-card p-6">
          <h2 className="font-display text-lg font-bold">Order Summary</h2>
          <div className="mt-4 flex gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-md border border-border px-3">
              <Tag width={15} height={15} className="text-muted-foreground" />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Coupon code"
                className="w-full bg-transparent py-2 text-sm outline-none"
              />
            </div>
            <button
              onClick={applyCoupon}
              className="rounded-md bg-secondary px-4 text-sm font-semibold"
            >
              Apply
            </button>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Try EXPRESS10 or WELCOME5</p>

          <dl className="mt-5 space-y-2.5 text-sm">
            <Row label="Subtotal" value={formatPKR(cartSubtotal)} />
            {discount > 0 && <Row label="Discount" value={`- ${formatPKR(discount)}`} accent />}
            <Row label="Shipping" value={shipping === 0 ? "Free" : formatPKR(shipping)} />
            <div className="my-3 border-t border-border" />
            <Row label="Total" value={formatPKR(total)} bold />
          </dl>

          <Link
            to="/checkout"
            className="mt-5 block rounded-md bg-primary py-3 text-center text-sm font-semibold text-primary-foreground"
          >
            Proceed to Checkout
          </Link>
          <p className="mt-3 text-center text-xs text-muted-foreground">Cash on Delivery available</p>
        </aside>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  bold,
  accent,
}: {
  label: string;
  value: string;
  bold?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="flex justify-between">
      <dt className={bold ? "font-bold" : "text-muted-foreground"}>{label}</dt>
      <dd className={bold ? "text-base font-bold" : accent ? "font-semibold text-success" : "font-medium"}>
        {value}
      </dd>
    </div>
  );
}
