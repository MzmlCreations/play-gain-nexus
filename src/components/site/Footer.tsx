import { Link } from "@tanstack/react-router";
import { Coins, Twitter, Instagram, Youtube, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
                <Coins className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg font-extrabold">
                Coins <span className="text-gradient">Hub</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              Play games, complete offers, and earn real rewards. No investment. Just play & earn.
            </p>
            <div className="mt-6 flex gap-3">
              {[Twitter, Instagram, Youtube, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social"
                  className="grid h-10 w-10 place-items-center rounded-xl glass transition hover:bg-white/10 hover:text-primary"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <FooterCol
            title="Product"
            items={[
              { label: "Features", href: "/#features" },
              { label: "Games", href: "/#games" },
              { label: "Rewards", href: "/#rewards" },
              { label: "Download", href: "/#download" },
            ]}
          />
          <FooterCol
            title="Company"
            items={[
              { label: "About", href: "/contact" },
              { label: "Contact", href: "/contact" },
              { label: "Support", href: "/contact" },
              { label: "FAQ", href: "/#faq" },
            ]}
          />
          <FooterCol
            title="Legal"
            items={[
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Service", href: "/privacy" },
              { label: "GDPR", href: "/privacy" },
              { label: "CCPA", href: "/privacy" },
            ]}
          />
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Coins Hub LLC. All rights reserved.</p>
          <p>Made with love for players worldwide 🎮</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-sm font-semibold text-white">{title}</h4>
      <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
        {items.map((it) =>
          it.href.startsWith("/") && !it.href.includes("#") ? (
            <li key={it.label}>
              <Link to={it.href} className="hover:text-white transition">
                {it.label}
              </Link>
            </li>
          ) : (
            <li key={it.label}>
              <a href={it.href} className="hover:text-white transition">
                {it.label}
              </a>
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
