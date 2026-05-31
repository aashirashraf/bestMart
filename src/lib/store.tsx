import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type CartItem = {
  id: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  qty: number;
};

export type Order = {
  id: string;
  createdAt: string;
  status: "Confirmed" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  items: CartItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  customer: {
    name: string;
    mobile: string;
    city: string;
    address: string;
    notes?: string;
  };
};

type StoreValue = {
  // cart
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, "qty">, qty?: number) => void;
  updateQty: (key: string, qty: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  // wishlist
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;
  // recently viewed
  recentlyViewed: string[];
  addRecentlyViewed: (id: string) => void;
  // orders
  orders: Order[];
  placeOrder: (order: Order) => void;
};

const StoreContext = createContext<StoreValue | null>(null);

const KEYS = {
  cart: "express_cart",
  wishlist: "express_wishlist",
  recent: "express_recent",
  orders: "express_orders",
};

function load<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export const cartKey = (id: string, size: string, color: string) => `${id}__${size}__${color}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(load(KEYS.cart, []));
    setWishlist(load(KEYS.wishlist, []));
    setRecentlyViewed(load(KEYS.recent, []));
    setOrders(load(KEYS.orders, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) save(KEYS.cart, cart);
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated) save(KEYS.wishlist, wishlist);
  }, [wishlist, hydrated]);
  useEffect(() => {
    if (hydrated) save(KEYS.recent, recentlyViewed);
  }, [recentlyViewed, hydrated]);
  useEffect(() => {
    if (hydrated) save(KEYS.orders, orders);
  }, [orders, hydrated]);

  const addToCart = useCallback((item: Omit<CartItem, "qty">, qty = 1) => {
    setCart((prev) => {
      const key = cartKey(item.id, item.size, item.color);
      const existing = prev.find((c) => cartKey(c.id, c.size, c.color) === key);
      if (existing) {
        return prev.map((c) =>
          cartKey(c.id, c.size, c.color) === key ? { ...c, qty: c.qty + qty } : c,
        );
      }
      return [...prev, { ...item, qty }];
    });
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((c) => (cartKey(c.id, c.size, c.color) === key ? { ...c, qty: Math.max(1, qty) } : c))
        .filter((c) => c.qty > 0),
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((c) => cartKey(c.id, c.size, c.color) !== key));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((id: string) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }, []);

  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const addRecentlyViewed = useCallback((id: string) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8));
  }, []);

  const placeOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((n, c) => n + c.qty, 0), [cart]);
  const cartSubtotal = useMemo(() => cart.reduce((n, c) => n + c.price * c.qty, 0), [cart]);

  const value: StoreValue = {
    cart,
    addToCart,
    updateQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartSubtotal,
    wishlist,
    toggleWishlist,
    isWishlisted,
    recentlyViewed,
    addRecentlyViewed,
    orders,
    placeOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}
