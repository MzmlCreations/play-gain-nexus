import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/site/Section";
import { HOW_STEPS, WAYS } from "./index";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How Coins Hub Works — Step by Step Guide" },
      {
        name: "description",
        content:
          "Learn how Coins Hub works: download the app, play games, watch rewarded ads, complete offers and surveys, then redeem your coins for real rewards.",
      },
      { property: "og:title", content: "How Coins Hub Works" },
      { property: "og:url", content: "/how-it-works" },
      {
        property: "og:description",
        content:
          "Step-by-step guide to earning coins and redeeming rewards on Coins Hub.",
      },
    ],
    links: [{ rel: "canonical", href: "/how-it-works" }],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <div className="pt-32">
      <Section className="!py-10">
        <SectionHeader
          eyebrow="How it works"
          title={<>Your complete <span className="text-gradient">earning guide</span></>}
          subtitle="Everything you need to know to start turning play time into real rewards."
        />
      </Section>

      <Section className="!pt-8">
        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary via-secondary to-accent md:block" />
          <div className="grid gap-6 md:gap-10">
            {HOW_STEPS.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06 }}
                className={`relative flex items-center md:w-1/2 ${i % 2 === 0 ? "md:pr-10" : "md:ml-auto md:pl-10"}`}
              >
                <div className="glass-strong flex w-full items-start gap-4 rounded-2xl p-6">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary shadow-glow">
                    <s.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold">{s.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
                <div className="absolute left-1/2 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-br from-primary to-secondary shadow-glow md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Ways to earn"
          title={<>Pick your <span className="text-gradient">earning style</span></>}
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WAYS.map((w) => (
            <div key={w.title} className="glass gradient-border rounded-3xl p-6">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary/40 to-secondary/40">
                <w.icon className="h-5 w-5 text-white" />
              </div>
              <p className="mt-4 font-display text-base font-bold">{w.title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{w.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}
