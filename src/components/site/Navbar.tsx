import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Coins, Menu, X, Play } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Home", to: "/" },
  { label: "Games", to: "/games" },
  { label: "Rewards", to: "/rewards" },
  { label: "How it works", to: "/how-it-works" },
  { label: "FAQ", to: "/faq" },
  { label: "Contact", to: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div
            className={`glass-strong flex items-center justify-between rounded-2xl px-4 sm:px-6 py-3 transition-all ${
              scrolled ? "shadow-glow" : ""
            }`}
          >
            <Link to="/" className="group flex items-center gap-2 shrink-0">
              <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-glow">
                <Coins className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg font-extrabold tracking-tight">
                Coins <span className="text-gradient">Hub</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-0.5 xl:flex">
              {links.map((l) => (
                <Link
                  key={l.label}
                  to={l.to}
                  className="relative rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                  activeProps={{ className: "text-primary" }}
                  activeOptions={{ exact: true }}
                >
                  {l.label}
                </Link>
              ))}
              <Link
                to="/privacy"
                className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                activeProps={{ className: "text-primary" }}
              >
                Privacy
              </Link>
            </nav>


            <div className="flex items-center gap-2">
              <a
                href="#download"
                className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
              >
                <Play className="h-4 w-4 fill-current" />
                Download
              </a>
              <button
                aria-label="Menu"
                className="grid h-10 w-10 place-items-center rounded-xl glass xl:hidden"
                onClick={() => setOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-[#3D4852]/40 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="absolute right-0 top-0 h-full w-80 max-w-[85vw] glass-strong p-6"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-lg font-extrabold">
                  Coins <span className="text-gradient">Hub</span>
                </span>
                <button
                  aria-label="Close"
                  onClick={() => setOpen(false)}
                  className="grid h-10 w-10 place-items-center rounded-xl glass"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="mt-8 flex flex-col gap-1">
                {[...links, { label: "Privacy", to: "/privacy" }].map((l, i) => (
                  <motion.div
                    key={l.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      to={l.to}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3 text-base font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
                      activeProps={{ className: "bg-primary/10 text-primary" }}
                    >
                      {l.label}
                    </Link>

                  </motion.div>
                ))}
                <a
                  href="#download"
                  onClick={() => setOpen(false)}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-semibold text-white shadow-glow"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Download App
                </a>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
