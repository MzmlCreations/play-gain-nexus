import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Gamepad2,
  Video,
  ClipboardList,
  Sparkles,
  Calendar,
  Wallet,
  Coins,
  Gift,
  Trophy,
  Users,
  Star,
  Shield,
  Zap,
  Globe,
  CheckCircle2,
  Download,
  ChevronDown,
  Dices,
  Lock,
  Ban,
  Eye,
  UserCheck,
  Server,
  Crown,
  Award,
  Rocket,
  Flame,
  Blocks,
  Puzzle,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionHeader } from "@/components/site/Section";
import { PhoneMockup } from "@/components/site/PhoneMockup";
import { AnimatedCounter } from "@/components/site/AnimatedCounter";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coins Hub | Play Games & Earn Rewards | No Investment Required" },
      {
        name: "description",
        content:
          "Coins Hub rewards users for playing games, completing surveys, watching rewarded ads, and finishing offers. No deposits, no investment, just fun and real rewards.",
      },
      { property: "og:title", content: "Coins Hub | Play Games & Earn Rewards" },
      { property: "og:url", content: "/" },
      {
        property: "og:description",
        content:
          "Play games, watch rewarded ads, complete surveys and offers. 100% free, no deposits, no investment.",
      },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Landing,
});

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };

function Landing() {
  return (
    <>
      <Hero />
      <Trust />
      <HowItWorks />
      <ThreeGames />
      <WaysToEarn />
      <Partners />
      <Rewards />
      <CoinSystem />
      <Withdrawal />
      <Security />
      <Testimonials />
      <FAQ />
      <DownloadCTA />
    </>
  );
}

/* ---------------------------------- HERO ---------------------------------- */
function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-16 lg:grid-cols-2 lg:items-center lg:pb-24">
        <motion.div variants={stagger} initial="hidden" animate="show" className="text-center lg:text-left">
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            100% Free, No Deposits, No Investment
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Play Games. Watch Ads.
            <br />
            Complete Offers.
            <br />
            <span className="text-gradient">Earn Rewards.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-xl text-base text-muted-foreground lg:mx-0">
            Coins Hub rewards users for playing games, completing surveys, watching
            rewarded ads, and finishing offers. No deposits, no investment, just fun
            activities and real rewards.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#download"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
            >
              <Download className="h-4 w-4" />
              Download Now
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#download"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-semibold text-foreground transition hover:opacity-90"
            >
              <Rocket className="h-4 w-4" />
              Start Earning Today
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-muted-foreground lg:justify-start"
          >
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-warning text-warning" />
                ))}
              </div>
              <span>4.9 rating</span>
            </div>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-secondary" /> 100K+ downloads
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-accent" /> Safe & Secure
            </span>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative flex justify-center">
          <PhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------- TRUST ---------------------------------- */
function Trust() {
  const stats = [
    { icon: Download, value: 100000, suffix: "+", label: "Downloads" },
    { icon: Star, value: 49, label: "★ Rating", format: (v: number) => (v / 10).toFixed(1) },
    { icon: Gift, value: 1000000, suffix: "+", label: "Rewards Paid" },
    { icon: Globe, value: 50, suffix: "+", label: "Countries" },
    { icon: Shield, value: 100, suffix: "%", label: "Secure Platform" },
  ];

  return (
    <Section className="!py-12">
      <div className="glass-strong grid grid-cols-2 gap-6 rounded-3xl p-6 sm:p-10 md:grid-cols-5">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center"
          >
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary">
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              {s.format ? s.format(s.value) : <AnimatedCounter value={s.value} suffix={s.suffix} />}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------------- HOW IT WORKS ------------------------------ */
export const HOW_STEPS = [
  { icon: Download, title: "Download App", desc: "Grab Coins Hub free from Google Play." },
  { icon: Users, title: "Create Account", desc: "Sign up in seconds, no card required." },
  { icon: Gamepad2, title: "Choose a Game", desc: "Pick from Coin Runner, Coin Stack or Coin Match." },
  { icon: Video, title: "Play & Watch Rewarded Ads", desc: "Earn coins as you play." },
  { icon: ClipboardList, title: "Complete Offers & Surveys", desc: "Boost your balance with quick tasks." },
  { icon: Gift, title: "Redeem Rewards", desc: "Cash out via PayPal or popular gift cards." },
] as const;

function HowItWorks() {
  return (
    <Section id="how">
      <SectionHeader
        eyebrow="How it works"
        title={<>How Coins Hub <span className="text-gradient">works</span></>}
        subtitle="From download to your first redemption, six simple steps, zero investment required."
      />

      <div className="relative mt-16">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary via-secondary to-accent md:block" />
        <div className="grid gap-6 md:gap-10">
          {HOW_STEPS.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex items-center md:w-1/2 ${i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"}`}
            >
              <div className="neu-inset flex w-full items-start gap-4 rounded-2xl p-5 transition-all duration-300 hover:[box-shadow:9px_9px_18px_rgba(163,177,198,0.55),-9px_-9px_18px_rgba(255,255,255,0.75)]">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-glow">
                  <s.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Step {i + 1}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold">{s.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                </div>
              </div>
              <div className="absolute left-1/2 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-primary to-secondary shadow-glow md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------ THREE GAMES ------------------------------ */
export const GAMES = [
  {
    slug: "coin-runner",
    icon: Flame,
    title: "Coin Runner",
    genre: "Endless Runner",
    tags: ["Rewarded Ads", "Daily Missions", "Leaderboards"],
    color: "from-primary to-secondary",
    desc: "Dash through neon streets, dodge obstacles, collect coins.",
  },
  {
    slug: "coin-stack",
    icon: Blocks,
    title: "Coin Stack",
    genre: "Hyper Casual",
    tags: ["Stack Coins", "Daily Challenges", "Combos"],
    color: "from-secondary to-accent",
    desc: "Perfect your timing to build sky-high coin towers.",
  },
  {
    slug: "coin-match",
    icon: Puzzle,
    title: "Coin Match",
    genre: "Match-3 Puzzle",
    tags: ["Match 3", "Bonus Rewards", "Power-ups"],
    color: "from-warning to-primary",
    desc: "Match coins in colorful puzzles for satisfying rewards.",
  },
] as const;

function ThreeGames() {
  return (
    <Section id="games">
      <SectionHeader
        eyebrow="Games"
        title={<>Three premium games. <span className="text-gradient">One wallet.</span></>}
        subtitle="Each game has its own vibe, all your coins live in a single shared wallet."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-6 md:grid-cols-3"
      >
        {GAMES.map((g) => (
          <motion.div key={g.slug} variants={fadeUp} whileHover={{ y: -10 }} className="group relative overflow-hidden rounded-3xl border border-white/10">
            <div className={`absolute inset-0 bg-gradient-to-br ${g.color} opacity-95`} />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.5), transparent 45%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.5), transparent 55%)",
              }}
            />
            <div className="relative flex h-full flex-col justify-between p-6 min-h-[380px]">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] font-semibold backdrop-blur">
                  {g.genre}
                </span>
                <motion.div whileHover={{ rotate: 12 }} className="grid h-12 w-12 place-items-center rounded-2xl bg-white/20 backdrop-blur">
                  <g.icon className="h-6 w-6 text-white" />
                </motion.div>
              </div>

              <div>
                <h3 className="font-display text-3xl font-extrabold text-white drop-shadow">
                  {g.title}
                </h3>
                <p className="mt-2 max-w-sm text-sm text-white/85">{g.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.tags.map((t) => (
                    <span key={t} className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  to="/games"
                  className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/30"
                >
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ------------------------------ WAYS TO EARN ----------------------------- */
export const WAYS = [
  { icon: Gamepad2, title: "Play Games", desc: "Discover fun games and earn as you play." },
  { icon: Video, title: "Watch Rewarded Ads", desc: "Short videos, instant coins." },
  { icon: ClipboardList, title: "Complete Surveys", desc: "Share your opinion, earn more." },
  { icon: Gift, title: "Offerwalls", desc: "Tasks from trusted partners." },
  { icon: Flame, title: "Daily Rewards", desc: "Streak bonuses every login." },
  { icon: Trophy, title: "Achievements", desc: "Unlock milestones for extra coins." },
  { icon: Dices, title: "Lucky Spin", desc: "Free daily spins for surprise rewards." },
  { icon: Users, title: "Referral Bonus", desc: "Invite friends and earn together." },
] as const;

function WaysToEarn() {
  return (
    <Section id="earn">
      <SectionHeader
        eyebrow="Ways to earn"
        title={<>Eight ways to <span className="text-gradient">stack coins</span></>}
        subtitle="Every method is optional. Every method is free."
      />
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {WAYS.map((w) => (
          <motion.div key={w.title} variants={fadeUp} whileHover={{ y: -6 }} className="glass gradient-border rounded-3xl p-6">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-secondary">
              <w.icon className="h-5 w-5 text-white" />
            </div>
            <p className="mt-4 font-display text-base font-bold">{w.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{w.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ------------------------------- PARTNERS -------------------------------- */
export const PARTNERS = [
  "IronSource",
  "Tapjoy",
  "AdGem",
  "Unity Ads",
  "Google AdMob",
  "AppLovin",
  "Pollfish",
  "CPALead",
  "Appen",
  "Clickworker",
  "SproutGigs",
  "Firebase",
] as const;

function Partners() {
  return (
    <Section id="partners">
      <SectionHeader
        eyebrow="Partners"
        title={<>Powered by <span className="text-gradient">trusted providers</span></>}
        subtitle="Coins Hub partners with trusted advertising and survey providers to deliver verified earning opportunities."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4"
      >
        {PARTNERS.map((p) => (
          <motion.div
            key={p}
            variants={fadeUp}
            whileHover={{ y: -4 }}
            className="neu-inset flex items-center gap-3 rounded-2xl px-4 py-4"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary font-display text-sm font-extrabold text-white">
              {p[0]}
            </div>
            <span className="truncate text-sm font-semibold">{p}</span>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* -------------------------------- REWARDS -------------------------------- */
export const REWARDS = [
  { name: "PayPal", accent: "#0070BA" },
  { name: "Amazon", accent: "#FF9900" },
  { name: "Google Play", accent: "#34A853" },
  { name: "Steam", accent: "#66C0F4" },
  { name: "Visa", accent: "#1A1F71" },
  { name: "Gift Cards", accent: "#F43F5E" },
] as const;

function Rewards() {
  return (
    <Section id="rewards" className="relative">
      {([
        { style: { top: "10%", left: "5%" }, d: 0 },
        { style: { top: "20%", right: "10%" }, d: 1 },
        { style: { bottom: "20%", left: "8%" }, d: 2 },
        { style: { bottom: "10%", right: "5%" }, d: 0.5 },
      ] as const).map((p, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-warning to-primary shadow-glow"
          style={p.style}
          animate={{ y: [0, -20, 0], rotate: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay: p.d, ease: "easeInOut" }}
        >
          <Coins className="h-5 w-5 text-white" />
        </motion.div>
      ))}

      <SectionHeader
        eyebrow="Rewards"
        title={<>Redeem for <span className="text-gradient">real rewards</span></>}
        subtitle="Convert your coins into your favorite reward methods. Fast, simple, transparent."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {REWARDS.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="neu-inset flex flex-col items-center gap-3 rounded-2xl p-6"
          >
            <div
              className="grid h-14 w-14 place-items-center rounded-2xl font-display text-xl font-extrabold text-white"
              style={{ background: `linear-gradient(135deg, ${r.accent}, ${r.accent}80)` }}
            >
              {r.name[0]}
            </div>
            <p className="text-center text-xs font-semibold">{r.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ COIN SYSTEM ------------------------------ */
export const TIERS = [
  {
    tier: "Tier 1",
    accent: "from-warning to-primary",
    countries: ["USA", "Canada", "UK", "Australia"],
    coinsAd: "10",
    coinsOffer: "500",
  },
  {
    tier: "Tier 2",
    accent: "from-primary to-secondary",
    countries: ["Europe", "Japan", "Singapore", "UAE"],
    coinsAd: "7",
    coinsOffer: "250",
  },
  {
    tier: "Tier 3",
    accent: "from-secondary to-accent",
    countries: ["Brazil", "Malaysia", "Thailand"],
    coinsAd: "5",
    coinsOffer: "125",
  },
  {
    tier: "Tier 4",
    accent: "from-accent to-warning",
    countries: ["India", "Pakistan", "Philippines"],
    coinsAd: "2",
    coinsOffer: "100",
  },
] as const;

function CoinSystem() {
  const [active, setActive] = useState(0);
  const t = TIERS[active];

  return (
    <Section id="coin-system">
      <SectionHeader
        eyebrow="Coin system"
        title={<>Transparent <span className="text-gradient">coin rates</span></>}
        subtitle="Rates vary by country based on advertiser demand. What you see is what you earn."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid gap-3 sm:grid-cols-2">
          {TIERS.map((row, i) => (
            <motion.button
              key={row.tier}
              onClick={() => setActive(i)}
              whileHover={{ y: -4 }}
              className={`text-left glass gradient-border rounded-2xl p-5 transition ${
                active === i ? "ring-2 ring-primary/60" : "opacity-90"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`inline-flex rounded-full bg-gradient-to-r ${row.accent} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white`}>
                  {row.tier}
                </span>
                <Crown className="h-4 w-4 text-warning" />
              </div>
              <p className="mt-3 text-sm font-semibold text-foreground">
                {row.countries.join(" · ")}
              </p>
              <div className="mt-4 flex items-center gap-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Video className="h-3.5 w-3.5 text-secondary" />
                  <span className="font-bold text-foreground">{row.coinsAd}</span> coins / ad
                </span>
                <span className="flex items-center gap-1.5">
                  <Gift className="h-3.5 w-3.5 text-accent" />
                  <span className="font-bold text-foreground">{row.coinsOffer}</span> coins / offer
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        <motion.div
          key={t.tier}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong flex flex-col justify-between rounded-3xl p-8"
        >
          <div>
            <span className={`inline-flex rounded-full bg-gradient-to-r ${t.accent} px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white`}>
              Selected · {t.tier}
            </span>
            <h3 className="mt-4 font-display text-3xl font-extrabold">
              {t.countries.join(", ")}
            </h3>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Per ad</p>
                <p className="mt-2 font-display text-4xl font-extrabold text-gradient">
                  {t.coinsAd}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">coins</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-5">
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Per offer</p>
                <p className="mt-2 font-display text-4xl font-extrabold text-gradient">
                  {t.coinsOffer}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">coins</p>
              </div>
            </div>
          </div>

          <p className="mt-8 text-xs text-muted-foreground">
            Withdraw from just <span className="font-bold text-foreground">5,000 coins ($5)</span>. Bonus coins added at higher thresholds.
          </p>
        </motion.div>
      </div>
    </Section>
  );
}

/* -------------------------- WITHDRAWAL TIMELINE -------------------------- */
export const WITHDRAWAL_STEPS = [
  { icon: Coins, title: "Minimum 5,000 Coins", desc: "= $5 in real rewards." },
  { icon: Wallet, title: "Request Withdrawal", desc: "Pick PayPal or a gift card." },
  { icon: UserCheck, title: "Admin Review", desc: "We verify legitimate activity." },
  { icon: Calendar, title: "Monthly Processing", desc: "Payouts sent on the 15th." },
  { icon: Gift, title: "Receive Reward", desc: "Funds arrive in your account." },
] as const;

function Withdrawal() {
  return (
    <Section id="withdrawal">
      <SectionHeader
        eyebrow="Withdrawals"
        title={<>Simple, <span className="text-gradient">predictable payouts</span></>}
        subtitle="A clear, honest process, from earning your first coin to receiving your reward."
      />

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {WITHDRAWAL_STEPS.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="glass gradient-border relative rounded-2xl p-5"
          >
            <div className="absolute -top-3 -left-3 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary text-xs font-bold text-white shadow-glow">
              {i + 1}
            </div>
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <p className="mt-4 font-display text-base font-bold">{s.title}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-10 glass-strong rounded-3xl border-l-4 border-warning p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-warning to-primary">
            <Calendar className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="font-display text-lg font-bold">Important notice</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Your <strong className="text-foreground">first withdrawal</strong> requires a longer
              processing period as described in the app policy, coins earned in a given month
              become available two months later. After your first withdrawal, all future
              payouts follow the regular monthly schedule (processed on the 15th of the
              following month).
            </p>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

/* -------------------------------- SECURITY ------------------------------- */
export const SECURITY = [
  { icon: Lock, title: "Encrypted Accounts", desc: "Bank-grade encryption in transit and at rest." },
  { icon: Shield, title: "Fraud Protection", desc: "Real-time bot & abuse detection." },
  { icon: Server, title: "Secure Rewards", desc: "Verified payouts through trusted processors." },
  { icon: Eye, title: "Privacy Protection", desc: "We never sell your personal data." },
  { icon: CheckCircle2, title: "GDPR Compliant", desc: "Full rights for EEA & UK users." },
  { icon: CheckCircle2, title: "CCPA Compliant", desc: "Full rights for California users." },
  { icon: Ban, title: "No Deposit Required", desc: "You'll never be asked to pay anything." },
  { icon: UserCheck, title: "One Account Per User", desc: "Fair play for everyone." },
] as const;

function Security() {
  return (
    <Section id="security">
      <SectionHeader
        eyebrow="Security"
        title={<>Your account, <span className="text-gradient">protected</span></>}
        subtitle="Coins Hub is built on the same standards that protect banks and enterprise apps."
      />
      <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true }} className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {SECURITY.map((s) => (
          <motion.div key={s.title} variants={fadeUp} whileHover={{ y: -6 }} className="glass gradient-border rounded-3xl p-6">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent to-secondary">
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <h3 className="mt-4 font-display text-base font-bold">{s.title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ------------------------------ TESTIMONIALS ----------------------------- */
function Testimonials() {
  const reviews = [
    { name: "Sarah K.", role: "Casual player", quote: "The most fun way to spend my breaks. Cashed out my first $10 in a week!" },
    { name: "Diego R.", role: "Gamer", quote: "Love the game selection. Feels premium and totally free." },
    { name: "Mei L.", role: "Student", quote: "Perfect for filling downtime. The interface is beautiful." },
    { name: "Amir H.", role: "Freelancer", quote: "Withdrawals are surprisingly quick after the first one. Big thumbs up." },
    { name: "Priya S.", role: "Reviewer", quote: "Trusted partners and no shady stuff. That matters." },
    { name: "Tom W.", role: "Player", quote: "The daily rewards keep me coming back every day." },
  ];

  return (
    <Section>
      <SectionHeader eyebrow="Testimonials" title={<>Loved by <span className="text-gradient">100,000+ players</span></>} />
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="glass gradient-border rounded-3xl p-6"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, k) => (
                <Star key={k} className="h-4 w-4 fill-warning text-warning" />
              ))}
            </div>
            <p className="mt-4 text-sm text-foreground/90">"{r.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-secondary font-display font-bold text-white">
                {r.name[0]}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{r.name}</p>
                <p className="truncate text-xs text-muted-foreground">{r.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ----------------------------------- FAQ --------------------------------- */
export const FAQS = [
  { q: "How do I earn?", a: "Play any of the three games, watch rewarded videos, complete surveys, and finish simple offers. Every completed activity credits coins to your wallet." },
  { q: "Do I need investment?", a: "No. Coins Hub is not an investment, gambling, or trading platform. All earning methods are 100% free." },
  { q: "How are rewards calculated?", a: "Coins earned depend on your country tier and the ad or offer. Coins convert to real rewards at a rate of 1,000 coins = $1." },
  { q: "How long do withdrawals take?", a: "Your first withdrawal takes about two months as described in the app policy. After that, all withdrawals follow the regular monthly schedule (payouts on the 15th)." },
  { q: "Can I play multiple games?", a: "Yes, all three games (Coin Runner, Coin Stack, Coin Match) share the same wallet." },
  { q: "How do surveys work?", a: "Our survey partners match you with short questionnaires. Complete them honestly and you'll be credited coins once the partner verifies your response." },
  { q: "Why are ads required?", a: "Rewarded video ads are how we generate the revenue that funds your payouts, that's what keeps Coins Hub free." },
] as const;

function FAQ() {
  return (
    <Section id="faq">
      <SectionHeader eyebrow="FAQ" title={<>Frequently asked <span className="text-gradient">questions</span></>} />
      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`i-${i}`} className="neu-inset overflow-hidden rounded-2xl border-none px-5">
              <AccordionTrigger className="py-5 text-left font-display text-base font-bold hover:no-underline [&>svg]:hidden">
                <span className="flex-1 pr-4">{f.q}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200" />
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

/* ------------------------------- DOWNLOAD -------------------------------- */
function DownloadCTA() {
  return (
    <Section id="download">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="glass-strong relative overflow-hidden rounded-[2.5rem] p-8 sm:p-14 text-center"
      >
        {/* Soft accent wash */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(108,99,255,0.12), transparent 55%), radial-gradient(circle at 80% 80%, rgba(56,178,172,0.12), transparent 55%)",
          }}
        />
        <div className="relative">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full neu-sm px-4 py-1.5 text-xs font-semibold text-muted-foreground">
            <Award className="h-3.5 w-3.5 text-warning" />
            Join 100,000+ players
          </div>
          <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-5xl">
            Start earning <span className="text-gradient">today</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Download Coins Hub and turn your free time into real rewards.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 text-left text-white transition hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #3D4852, #1F2933)",
                boxShadow:
                  "9px 9px 18px rgba(163,177,198,0.55), -9px -9px 18px rgba(255,255,255,0.7)",
              }}
            >
              <Play className="h-6 w-6 fill-white text-white" />
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] text-white/70">GET IT ON</span>
                <span className="font-display text-base font-bold text-white">Google Play</span>
              </span>
            </a>
            <button
              disabled
              className="inline-flex cursor-not-allowed items-center gap-3 rounded-2xl neu-inset px-6 py-3.5 text-left text-foreground opacity-80"
            >
              <Sparkles className="h-6 w-6 text-primary" />
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] text-muted-foreground">COMING SOON</span>
                <span className="font-display text-base font-bold">App Store</span>
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

// Also export Zap so it's not unused by imports elsewhere accidentally
export { Zap };
