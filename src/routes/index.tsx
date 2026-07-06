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
  Puzzle,
  Car,
  Swords,
  Compass,
  Dices,
  ChevronDown,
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
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Coins Hub – Play Games & Earn Rewards | No Investment Required" },
      {
        name: "description",
        content:
          "Play games, complete offers, watch rewarded ads, and finish surveys to earn rewards with Coins Hub. No deposits, no investment, just fun activities and exciting rewards.",
      },
      { property: "og:title", content: "Coins Hub – Play Games & Earn Rewards" },
      { property: "og:url", content: "/" },
      {
        property: "og:description",
        content:
          "Earn coins by playing games, watching rewarded ads and completing surveys. 100% free, no investment.",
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

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

function Landing() {
  return (
    <>
      <Hero />
      <Trust />
      <Features />
      <HowItWorks />
      <EarningMethods />
      <Games />
      <Rewards />
      <WhyChoose />
      <Screenshots />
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
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="text-center lg:text-left"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground"
          >
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            100% Free — No Investment Required
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Play Games.
            <br />
            Complete Tasks.
            <br />
            <span className="text-gradient">Earn Rewards.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 text-lg font-semibold text-white/90"
          >
            No Investment. Just Play & Earn.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-4 max-w-xl text-base text-muted-foreground lg:mx-0"
          >
            Coins Hub rewards users for playing games, watching rewarded ads,
            completing surveys, and finishing simple offers. Every activity earns
            coins that can be redeemed through supported reward methods.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          >
            <a
              href="#download"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-105"
            >
              <Download className="h-4 w-4" />
              Download Now
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Play className="h-4 w-4" />
              How It Works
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
              <span>4.8 rating</span>
            </div>
            <span className="flex items-center gap-1.5">
              <Users className="h-4 w-4 text-secondary" /> 100K+ downloads
            </span>
            <span className="flex items-center gap-1.5">
              <Shield className="h-4 w-4 text-accent" /> Safe & Secure
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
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
    { icon: Star, value: 48, label: "★ Rating", format: (v: number) => (v / 10).toFixed(1) },
    { icon: Coins, value: 5000000, suffix: "+", label: "Coins Earned" },
    { icon: Globe, value: 120, suffix: "+", label: "Countries" },
  ];

  return (
    <Section className="!py-12">
      <div className="glass-strong grid grid-cols-2 gap-6 rounded-3xl p-6 sm:p-10 md:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <div className="mx-auto grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30">
              <s.icon className="h-5 w-5 text-white" />
            </div>
            <p className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
              {s.format ? (
                <>{s.format(s.value)}</>
              ) : (
                <AnimatedCounter value={s.value} suffix={s.suffix} />
              )}
            </p>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------- FEATURES -------------------------------- */
function Features() {
  const features = [
    { icon: Gamepad2, title: "Play Games", desc: "Play exciting games and collect coins.", color: "from-primary to-secondary" },
    { icon: Video, title: "Watch Ads", desc: "Earn coins by watching rewarded videos.", color: "from-secondary to-accent" },
    { icon: ClipboardList, title: "Complete Surveys", desc: "Share your opinion and earn rewards.", color: "from-accent to-warning" },
    { icon: Sparkles, title: "Offerwall", desc: "Finish simple tasks from trusted partners.", color: "from-warning to-primary" },
    { icon: Calendar, title: "Daily Rewards", desc: "Claim generous bonuses every single day.", color: "from-primary to-accent" },
    { icon: Wallet, title: "Fast Withdrawals", desc: "Redeem rewards quickly after reaching the minimum threshold.", color: "from-secondary to-primary" },
  ];

  return (
    <Section id="features">
      <SectionHeader
        eyebrow="Features"
        title={<>Everything you need to <span className="text-gradient">earn on the go</span></>}
        subtitle="A premium reward experience built on top of the games, surveys and offers you already love."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {features.map((f) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl glass gradient-border p-6 transition"
          >
            <div className={`inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${f.color} shadow-glow`}>
              <f.icon className="h-5 w-5 text-white" />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-primary/20 opacity-0 blur-3xl transition group-hover:opacity-100" />
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ------------------------------ HOW IT WORKS ------------------------------ */
function HowItWorks() {
  const steps = [
    { icon: Download, title: "Download Coins Hub", desc: "Get the app free from Google Play or the App Store." },
    { icon: Users, title: "Create Account", desc: "Sign up in seconds — no card, no deposit." },
    { icon: Gamepad2, title: "Play Games", desc: "Discover new games and earn as you play." },
    { icon: Video, title: "Watch Ads", desc: "Tap in for rewarded video breaks." },
    { icon: ClipboardList, title: "Complete Offers", desc: "Finish surveys and simple tasks." },
    { icon: Gift, title: "Redeem Rewards", desc: "Cash out through supported reward methods." },
  ];

  return (
    <Section id="how">
      <SectionHeader
        eyebrow="How it works"
        title={<>Start earning in <span className="text-gradient">6 easy steps</span></>}
        subtitle="From download to your first redemption — the whole journey is simple, transparent, and free."
      />

      <div className="relative mt-16">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary via-secondary to-accent md:block" />
        <div className="grid gap-6 md:gap-10">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex items-center md:w-1/2 ${
                i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"
              }`}
            >
              <div className="glass-strong flex w-full items-start gap-4 rounded-2xl p-5">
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

/* --------------------------- EARNING METHODS ------------------------------ */
function EarningMethods() {
  const items = [
    { icon: Gamepad2, title: "Play Games" },
    { icon: Sparkles, title: "Offerwall" },
    { icon: Video, title: "Rewarded Ads" },
    { icon: ClipboardList, title: "Surveys" },
    { icon: Calendar, title: "Daily Check-in" },
    { icon: Trophy, title: "Achievements" },
    { icon: Users, title: "Referral Bonus" },
    { icon: Dices, title: "Lucky Spin" },
  ];

  return (
    <Section id="earn">
      <SectionHeader
        eyebrow="Ways to earn"
        title={<>Eight ways to <span className="text-gradient">stack coins</span></>}
        subtitle="Pick whatever fits your mood. Everything is optional, everything is free."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
      >
        {items.map((it) => (
          <motion.div
            key={it.title}
            variants={fadeUp}
            whileHover={{ y: -6, scale: 1.02 }}
            className="glass gradient-border flex flex-col items-center justify-center rounded-3xl p-6 text-center"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/40">
              <it.icon className="h-5 w-5 text-white" />
            </div>
            <p className="mt-4 font-display text-base font-bold">{it.title}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* --------------------------------- GAMES ---------------------------------- */
function Games() {
  const games = [
    { icon: Dices, title: "Arcade", color: "from-primary to-secondary", plays: "48k plays" },
    { icon: Puzzle, title: "Puzzle", color: "from-secondary to-accent", plays: "62k plays" },
    { icon: Car, title: "Racing", color: "from-warning to-primary", plays: "39k plays" },
    { icon: Swords, title: "Action", color: "from-primary to-warning", plays: "51k plays" },
    { icon: Compass, title: "Adventure", color: "from-accent to-secondary", plays: "27k plays" },
    { icon: Gamepad2, title: "Casual", color: "from-secondary to-primary", plays: "84k plays" },
  ];

  return (
    <Section id="games">
      <SectionHeader
        eyebrow="Games"
        title={<>A game for <span className="text-gradient">every kind of player</span></>}
        subtitle="Explore dozens of hand-picked games across categories — new titles added every week."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {games.map((g) => (
          <motion.div
            key={g.title}
            variants={fadeUp}
            whileHover={{ y: -8 }}
            className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${g.color} opacity-90`} />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.4), transparent 40%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.4), transparent 50%)",
              }}
            />
            <div className="absolute inset-0 flex flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-black/30 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {g.plays}
                </span>
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white/20 backdrop-blur transition group-hover:scale-110">
                  <Play className="h-4 w-4 fill-white text-white" />
                </div>
              </div>
              <div>
                <g.icon className="h-10 w-10 text-white drop-shadow-lg" />
                <h3 className="mt-2 font-display text-2xl font-extrabold text-white drop-shadow">
                  {g.title}
                </h3>
                <p className="mt-1 text-xs text-white/80">Earn up to 500 coins per session</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* -------------------------------- REWARDS --------------------------------- */
function Rewards() {
  const rewards = [
    { name: "PayPal", accent: "#0070BA" },
    { name: "Amazon", accent: "#FF9900" },
    { name: "Google Play", accent: "#34A853" },
    { name: "Steam", accent: "#66C0F4" },
    { name: "Visa", accent: "#1A1F71" },
    { name: "App Store", accent: "#0D96F6" },
    { name: "Xbox", accent: "#107C10" },
    { name: "PlayStation", accent: "#003791" },
  ];

  return (
    <Section id="rewards" className="relative">
      {/* Floating coins */}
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
        subtitle="Convert your coins into your favorite reward methods. Fast, simple, and transparent."
      />

      <div className="mt-14 grid gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {rewards.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ y: -6, scale: 1.03 }}
            className="glass gradient-border flex flex-col items-center gap-3 rounded-2xl p-6"
          >
            <div
              className="grid h-14 w-14 place-items-center rounded-2xl font-display text-xl font-extrabold text-white"
              style={{
                background: `linear-gradient(135deg, ${r.accent}, ${r.accent}80)`,
              }}
            >
              {r.name[0]}
            </div>
            <p className="text-sm font-semibold">{r.name}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------- WHY CHOOSE ------------------------------- */
function WhyChoose() {
  const items = [
    { icon: Wallet, title: "No Deposit Required", desc: "Nothing to buy, ever." },
    { icon: Gift, title: "100% Free", desc: "Every earning method is free to use." },
    { icon: Shield, title: "Secure Account", desc: "Bank-grade security & privacy." },
    { icon: CheckCircle2, title: "Trusted Partners", desc: "Only vetted survey & ad networks." },
    { icon: Sparkles, title: "Simple Interface", desc: "Delightful UX for every age." },
    { icon: Zap, title: "Fast Reward Tracking", desc: "Real-time coin updates." },
    { icon: Globe, title: "Global Availability", desc: "Works in 120+ countries." },
    { icon: Trophy, title: "Daily Motivation", desc: "Streaks, achievements, and quests." },
  ];

  return (
    <Section>
      <SectionHeader
        eyebrow="Why Coins Hub"
        title={<>Built to be <span className="text-gradient">simple and fair</span></>}
        subtitle="A rewards experience that respects your time — no gimmicks, no hidden fees."
      />
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
        className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {items.map((it) => (
          <motion.div
            key={it.title}
            variants={fadeUp}
            className="glass gradient-border rounded-3xl p-6"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent to-secondary">
              <it.icon className="h-5 w-5 text-white" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold">{it.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{it.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}

/* ------------------------------ SCREENSHOTS ------------------------------- */
function Screenshots() {
  const screens = [
    { title: "Home", subtitle: "Your daily hub", c: "from-primary to-secondary" },
    { title: "Games", subtitle: "Play & earn", c: "from-secondary to-accent" },
    { title: "Wallet", subtitle: "Track your coins", c: "from-accent to-warning" },
    { title: "Rewards", subtitle: "Cash out easy", c: "from-warning to-primary" },
    { title: "Offers", subtitle: "Simple tasks", c: "from-primary to-accent" },
  ];
  const [i, setI] = useState(0);

  return (
    <Section id="screens">
      <SectionHeader
        eyebrow="Screenshots"
        title={<>A closer look at <span className="text-gradient">Coins Hub</span></>}
      />
      <div className="mt-14 flex flex-wrap items-end justify-center gap-6">
        {screens.map((s, idx) => (
          <motion.button
            key={s.title}
            onClick={() => setI(idx)}
            animate={{
              y: idx === i ? -10 : 0,
              scale: idx === i ? 1.06 : 0.94,
              opacity: idx === i ? 1 : 0.55,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="relative h-96 w-52 shrink-0 overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl"
          >
            <div className={`absolute inset-0 bg-gradient-to-br ${s.c}`} />
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.5), transparent 45%)",
              }}
            />
            <div className="relative flex h-full flex-col items-center justify-end p-6 text-center">
              <p className="text-xs text-white/80">{s.subtitle}</p>
              <p className="font-display text-2xl font-extrabold text-white drop-shadow">
                {s.title}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {screens.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Screen ${idx + 1}`}
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === i ? "w-8 bg-primary" : "w-2 bg-white/20"
            }`}
          />
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ TESTIMONIALS ------------------------------ */
function Testimonials() {
  const reviews = [
    {
      name: "Sarah K.",
      role: "Casual player",
      quote:
        "The most fun way to spend my breaks. Cashed out my first $10 in a week!",
    },
    { name: "Diego R.", role: "Gamer", quote: "Love the game selection. Feels premium and totally free." },
    { name: "Mei L.", role: "Student", quote: "Perfect for filling downtime. The interface is beautiful." },
    { name: "Amir H.", role: "Freelancer", quote: "Withdrawals are surprisingly quick. Big thumbs up." },
    { name: "Priya S.", role: "Reviewer", quote: "Trusted partners and no shady stuff. That matters." },
    { name: "Tom W.", role: "Player", quote: "The daily rewards keep me coming back every day." },
  ];

  return (
    <Section>
      <SectionHeader
        eyebrow="Testimonials"
        title={<>Loved by <span className="text-gradient">100,000+ players</span></>}
      />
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
            <p className="mt-4 text-sm text-white/90">"{r.quote}"</p>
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

/* ----------------------------------- FAQ ---------------------------------- */
function FAQ() {
  const faqs = [
    {
      q: "Is Coins Hub free?",
      a: "Yes — 100% free. Coins Hub never requires payment, deposit, subscription or investment to use.",
    },
    {
      q: "Do I need to invest?",
      a: "No. Coins Hub is not an investment, gambling, or trading platform. You only earn by engaging in free activities like games, ads, surveys, and offers.",
    },
    {
      q: "How do rewards work?",
      a: "Every activity earns coins that accumulate in your account. Once you hit the minimum threshold you can redeem for supported reward methods.",
    },
    {
      q: "How long do withdrawals take?",
      a: "Most redemptions are processed within 24–72 hours depending on the reward provider.",
    },
    {
      q: "Can anyone join?",
      a: "Coins Hub is available to users 18 and older in supported countries.",
    },
    {
      q: "Is my information secure?",
      a: "Yes. We follow modern security best practices and only work with trusted partners for offers and surveys.",
    },
  ];

  return (
    <Section id="faq">
      <SectionHeader
        eyebrow="FAQ"
        title={<>Frequently asked <span className="text-gradient">questions</span></>}
      />
      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`i-${i}`}
              className="glass gradient-border overflow-hidden rounded-2xl border-none px-5"
            >
              <AccordionTrigger className="py-5 text-left font-display text-base font-bold hover:no-underline [&>svg]:hidden">
                <span className="flex-1 pr-4">{f.q}</span>
                <ChevronDown className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200" />
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}

/* ------------------------------- DOWNLOAD --------------------------------- */
function DownloadCTA() {
  return (
    <Section id="download">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="relative overflow-hidden rounded-[2.5rem] border border-white/10 p-8 sm:p-14 text-center"
        style={{
          background:
            "linear-gradient(135deg, rgba(124,58,237,0.35), rgba(59,130,246,0.25), rgba(34,197,94,0.25))",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2), transparent 40%), radial-gradient(circle at 80% 80%, rgba(0,0,0,0.3), transparent 50%)",
          }}
        />
        <div className="relative">
          <h2 className="font-display text-3xl font-extrabold sm:text-5xl">
            Start earning <span className="text-gradient">today</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-white/90">
            Download Coins Hub and join 100,000+ players turning their free time into real rewards.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#"
              className="inline-flex items-center gap-3 rounded-2xl bg-black px-6 py-3.5 text-left transition hover:scale-105"
            >
              <Play className="h-6 w-6 fill-white text-white" />
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] text-white/70">GET IT ON</span>
                <span className="font-display text-base font-bold text-white">Google Play</span>
              </span>
            </a>
            <button
              disabled
              className="inline-flex cursor-not-allowed items-center gap-3 rounded-2xl bg-white/10 px-6 py-3.5 text-left opacity-70"
            >
              <div className="grid h-6 w-6 place-items-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="flex flex-col leading-tight">
                <span className="text-[10px] text-white/70">COMING SOON</span>
                <span className="font-display text-base font-bold text-white">App Store</span>
              </span>
            </button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
