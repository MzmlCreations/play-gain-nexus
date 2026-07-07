import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { AnimatedBackground } from "@/components/site/AnimatedBackground";

function NotFoundComponent() {
  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-4">
      <AnimatedBackground />
      <div className="relative max-w-md text-center">
        <h1 className="text-8xl font-extrabold text-gradient">404</h1>
        <h2 className="mt-4 text-2xl font-semibold">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="rounded-full glass px-5 py-2 text-sm font-semibold">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Coins Hub | Play Games & Earn Rewards | No Investment Required" },
      {
        name: "description",
        content:
          "Play games, complete offers, watch rewarded ads, and finish surveys to earn rewards with Coins Hub. No deposits, no investment, just fun activities and exciting rewards.",
      },
      {
        name: "keywords",
        content:
          "play games earn rewards, rewarded ads app, earn coins app, survey rewards, offerwall app, gaming rewards, Coins Hub",
      },
      { name: "author", content: "Coins Hub LLC" },
      { name: "theme-color", content: "#E0E5EC" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Coins Hub" },
      { property: "og:title", content: "Coins Hub | Play Games & Earn Rewards | No Investment Required" },
      {
        property: "og:description",
        content:
          "Earn coins by playing games, watching rewarded ads, completing surveys and simple offers. No deposits. No investment.",
      },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Coins Hub | Play Games & Earn Rewards | No Investment Required" },
      {
        name: "twitter:description",
        content:
          "Play games, watch rewarded ads, complete surveys and redeem real rewards. 100% free, no investment.",
      },
      { name: "description", content: "Coins Hub rewards users for playing games, completing surveys, watching rewarded ads, and finishing offers. No deposits, no investment, just fun and real rewards." },
      { property: "og:description", content: "Coins Hub rewards users for playing games, completing surveys, watching rewarded ads, and finishing offers. No deposits, no investment, just fun and real rewards." },
      { name: "twitter:description", content: "Coins Hub rewards users for playing games, completing surveys, watching rewarded ads, and finishing offers. No deposits, no investment, just fun and real rewards." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/3e609be4-71fd-46cb-9182-122c4b4173fa" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/3e609be4-71fd-46cb-9182-122c4b4173fa" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16x16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png" },
      { rel: "icon", type: "image/png", sizes: "64x64", href: "/favicon-64x64.png" },
      { rel: "shortcut icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=DM+Sans:wght@400;500;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MobileApplication",
          name: "Coins Hub",
          operatingSystem: "ANDROID, IOS",
          applicationCategory: "GameApplication",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            ratingCount: "100000",
          },
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          publisher: { "@type": "Organization", name: "Coins Hub LLC" },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
        <AnimatedBackground />
        <Navbar />
        <main className="relative">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
