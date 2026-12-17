import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Coins, Wallet, Gift, Calendar, UserCheck } from "lucide-react";
import { Section, SectionHeader } from "@/components/site/Section";
import { REWARDS, TIERS, WITHDRAWAL_STEPS } from "./index";

export const Route = createFileRoute("/rewards")({
  head: () => ({
    meta: [
      { title: "Rewards, Coin System & Withdrawals | Coins Hub" },
      {
        name: "description",
        content:
          "See how Coins Hub coins convert into PayPal cash and popular gift cards. Learn the tier-based coin system and the monthly withdrawal schedule.",
      },
      { property: "og:title", content: "Rewards, Coins Hub" },
      { property: "og:url", content: "/rewards" },
      {
        property: "og:description",
        content: "Redeem coins for PayPal, Amazon, Google Play, Steam and more.",
      },
    ],
    links: [{ rel: "canonical", href: "/rewards" }],
  }),
  component: RewardsPage,
});

function RewardsPage() {
  return (
    <div className="pt-32">
      <Section className="!py-10">
        <SectionHeader
          eyebrow="Rewards"
          title={<>Your wallet, your <span className="text-gradient">real rewards</span></>}
          subtitle="Cash out via PayPal or your favorite gift cards. 1,000 coins = $1."
        />
      </Section>

      {/* Wallet strip */}
      <Section className="!py-10">
        <div className="glass-strong rounded-[2rem] p-6 sm:p-10">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-gradient-to-br from-primary to-secondary p-6 shadow-glow">
              <div className="flex items-center gap-2 text-white/80">
                <Wallet className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Balance preview</span>
              </div>
              <p className="mt-3 font-display text-4xl font-extrabold text-white">12,847 <span className="text-lg">coins</span></p>
              <p className="mt-1 text-sm text-white/80">≈ $12.84 available</p>
            </div>
            <MetricCard label="Minimum" value="5,000" unit="coins = $5" />
            <MetricCard label="Monthly cap" value="$500" unit="per user" />
          </div>
        </div>
      </Section>

      {/* Redemption methods */}
      <Section>
        <SectionHeader
          eyebrow="Payment methods"
          title={<>Redeem for <span className="text-gradient">what you love</span></>}
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {REWARDS.map((r) => (
            <motion.div
              key={r.name}
              whileHover={{ y: -6, scale: 1.03 }}
              className="glass gradient-border flex flex-col items-center gap-3 rounded-2xl p-6"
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

      {/* Coin system */}
      <Section>
        <SectionHeader
          eyebrow="Coin system"
          title={<>Tier-based <span className="text-gradient">coin rates</span></>}
          subtitle="Coin values are set per country based on advertiser demand."
        />
        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 glass-strong">
          <div className="grid grid-cols-[80px_1fr_100px_100px] gap-4 border-b border-white/10 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span>Tier</span>
            <span>Countries</span>
            <span className="text-right">Per Ad</span>
            <span className="text-right">Per Offer</span>
          </div>
          {TIERS.map((t) => (
            <div
              key={t.tier}
              className="grid grid-cols-[80px_1fr_100px_100px] items-center gap-4 border-b border-border px-6 py-5 last:border-b-0 hover:bg-primary/5"
            >
              <span className={`inline-flex w-fit rounded-full bg-gradient-to-r ${t.accent} px-3 py-1 text-[11px] font-bold text-white`}>
                {t.tier}
              </span>
              <span className="text-sm text-white/90">{t.countries.join(", ")}</span>
              <span className="text-right font-display text-lg font-extrabold">{t.coinsAd}</span>
              <span className="text-right font-display text-lg font-extrabold">{t.coinsOffer}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* Withdrawal */}
      <Section>
        <SectionHeader
          eyebrow="Withdrawals"
          title={<>How <span className="text-gradient">withdrawals work</span></>}
          subtitle="Simple, monthly, transparent."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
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
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-primary/40 to-secondary/40">
                <s.icon className="h-5 w-5 text-white" />
              </div>
              <p className="mt-4 font-display text-base font-bold">{s.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <InfoBlock icon={Calendar} title="First withdrawal">
            Your first withdrawal usually arrives in about 45–60 days, as described in the app policy. Coins
            earned in a month become available for withdrawal two months later.
          </InfoBlock>
          <InfoBlock icon={UserCheck} title="Recurring withdrawals">
            After your first withdrawal, all future withdrawals follow the regular monthly
            schedule, coins earned in a month are available on the 15th of the next month.
          </InfoBlock>
        </div>
      </Section>
    </div>
  );
}

function MetricCard({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="rounded-2xl bg-white/5 p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-3 font-display text-3xl font-extrabold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{unit}</p>
    </div>
  );
}

function InfoBlock({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Coins;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass-strong rounded-2xl border-l-4 border-primary p-6">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-display text-base font-bold">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{children}</p>
        </div>
      </div>
    </div>
  );
}
