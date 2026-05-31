import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Twitter, Mail, Phone } from "lucide-react";

import { categories } from "@/data/categories";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-primary text-primary-foreground">
      <div className="container-px mx-auto grid max-w-7xl gap-10 py-14 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-primary-foreground">
            EXPRESS
          </h3>
          <p className="mt-3 max-w-xs text-sm text-primary-foreground/70">
            Fashion delivered to your door. Premium garments, bags and accessories — with Cash on
            Delivery across Pakistan.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full border border-primary-foreground/20 transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Icon width={16} height={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">Shop</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  to="/category/$slug"
                  params={{ slug: c.slug }}
                  className="transition-colors hover:text-primary-foreground"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">Company</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
            <li>
              <Link to="/about" className="transition-colors hover:text-primary-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-primary-foreground">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faqs" className="transition-colors hover:text-primary-foreground">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/returns" className="transition-colors hover:text-primary-foreground">
                Return Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wide text-accent">Legal & Help</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/70">
            <li>
              <Link to="/privacy" className="transition-colors hover:text-primary-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="transition-colors hover:text-primary-foreground">
                Terms & Conditions
              </Link>
            </li>
            <li className="flex items-center gap-2 pt-1">
              <Phone width={15} height={15} className="text-accent" /> 0300-1234567
            </li>
            <li className="flex items-center gap-2">
              <Mail width={15} height={15} className="text-accent" /> help@express.pk
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Express. All rights reserved. · Cash on Delivery only.
      </div>
    </footer>
  );
}
