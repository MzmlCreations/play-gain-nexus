import { motion } from "framer-motion";
import { Coins, Twitter, Instagram, Youtube, Facebook } from "lucide-react";
import { Link } from "@tanstack/react-router";

const cols = [
  {
    title: "Product",
    items: [
      { label: "Games", to: "/games" },
      { label: "Rewards", to: "/rewards" },
      { label: "How it works", to: "/how-it-works" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "Contact", to: "/contact" },
      { label: "Support", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms & Conditions", to: "/terms" },
      { label: "Delete Account", to: "/delete-account" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link to="/" className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                <Coins className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg font-extrabold">
                Coins <span className="text-gradient">Hub</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Play games, complete offers, and earn real rewards. No deposits.
              Just play & earn.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <motion.a
                  whileHover={{ y: -3 }}
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-10 w-10 place-items-center rounded-xl glass transition hover:text-primary hover:-translate-y-0.5"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-white">{c.title}</h4>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {c.items.map((it) => (
                  <li key={it.label}>
                    <Link to={it.to} className="hover:text-primary transition">
                      {it.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Coins Hub LLC. All rights reserved.</p>
          <p>Made with love for players worldwide 🎮</p>
        </div>
      </div>
    </footer>
  );
}
