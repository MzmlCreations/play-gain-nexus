import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Coins, Play, Star, Trophy, Zap } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";
import { GAMES } from "./index";

export const Route = createFileRoute("/games")({
  head: () => ({
    meta: [
      { title: "Games, Coin Runner, Coin Stack & Coin Match | Coins Hub" },
      {
        name: "description",
        content:
          "Explore all three Coins Hub games: Coin Runner (endless runner), Coin Stack (hyper casual), and Coin Match (match-3 puzzle). One wallet, three ways to earn.",
      },
      { property: "og:title", content: "Coins Hub Games" },
      { property: "og:url", content: "/games" },
      {
        property: "og:description",
        content: "Three premium games. One shared wallet. Free to play.",
      },
    ],
    links: [{ rel: "canonical", href: "/games" }],
  }),
  component: GamesPage,
});

function GamesPage() {
  return (
    <div className="pt-32">
      <Section className="!py-10">
        <SectionHeader
          eyebrow="Games"
          title={<>Three premium games. <span className="text-gradient">One wallet.</span></>}
          subtitle="Every game shares your Coins Hub balance, earn wherever you play."
        />
      </Section>

      <Section className="!pt-0">
        <div className="space-y-16">
          {GAMES.map((g, i) => (
            <motion.div
              key={g.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className={`grid gap-8 lg:grid-cols-2 lg:items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}
            >
              {/* Visual */}
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 aspect-[5/4]">
                <div className={`absolute inset-0 bg-gradient-to-br ${g.color}`} />
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5), transparent 45%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.4), transparent 55%)",
                  }}
                />
                <div className="relative flex h-full flex-col justify-between p-8">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      {g.genre}
                    </span>
                    <div className="flex items-center gap-1 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                      <Star className="h-3 w-3 fill-warning text-warning" /> Free to play
                    </div>
                  </div>
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="mx-auto grid h-32 w-32 place-items-center rounded-[2rem] bg-white/20 backdrop-blur shadow-2xl"
                  >
                    <g.icon className="h-16 w-16 text-white" />
                  </motion.div>
                  <div className="flex flex-wrap gap-2">
                    {g.tags.map((t) => (
                      <span key={t} className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium text-white backdrop-blur">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs font-semibold text-muted-foreground">
                  Game {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
                  {g.title}
                </h2>
                <p className="mt-3 text-base text-muted-foreground">{g.desc}</p>

                <div className="mt-6 grid grid-cols-3 gap-3">
                  <MiniStat icon={Play} label="Rewarded ads" value="25 / day" />
                  <MiniStat icon={Trophy} label="Daily missions" value="Yes" />
                  <MiniStat icon={Zap} label="Fun factor" value="High" />
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="/#download"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
                  >
                    <Coins className="h-4 w-4" /> Play & Earn
                  </a>
                  <Link
                    to="/rewards"
                    className="inline-flex items-center gap-2 rounded-full glass px-5 py-3 text-sm font-semibold text-foreground transition hover:text-primary"
                  >
                    View rewards <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Coins;
  label: string;
  value: string;
}) {
  return (
    <div className="glass rounded-2xl p-3">
      <Icon className="h-4 w-4 text-primary" />
      <p className="mt-2 text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm font-bold">{value}</p>
    </div>
  );
}
