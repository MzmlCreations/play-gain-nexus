import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, HelpCircle, Search } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Section, SectionHeader } from "@/components/site/Section";
import { FAQS } from "./index";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ — Coins Hub Help Center" },
      {
        name: "description",
        content:
          "Answers to common Coins Hub questions about earning, rewards, withdrawals, security, and account eligibility.",
      },
      { property: "og:title", content: "Coins Hub FAQ" },
      { property: "og:url", content: "/faq" },
      {
        property: "og:description",
        content: "Everything you need to know about earning and withdrawing.",
      },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
  }),
  component: FAQPage,
});

const EXTRA = [
  { q: "Is Coins Hub free?", a: "Yes — 100% free. No deposits, no subscription, no in-app purchases required to earn." },
  { q: "How old do I need to be?", a: "You must be 18 or older to create a Coins Hub account." },
  { q: "Can I use a VPN?", a: "No. Using a VPN to change your country tier is against our fair play rules and can result in a permanent ban." },
  { q: "Can I have multiple accounts?", a: "One account per person and per device. Multiple accounts will be suspended." },
];

function FAQPage() {
  const [query, setQuery] = useState("");
  const all = useMemo(() => [...FAQS, ...EXTRA], []);
  const filtered = useMemo(
    () =>
      all.filter(
        (f) =>
          f.q.toLowerCase().includes(query.toLowerCase()) ||
          f.a.toLowerCase().includes(query.toLowerCase()),
      ),
    [all, query],
  );

  return (
    <div className="pt-32">
      <Section className="!py-10">
        <SectionHeader
          eyebrow="Help center"
          title={<>Frequently asked <span className="text-gradient">questions</span></>}
          subtitle="Search below or browse the full list."
        />

        <div className="mx-auto mt-10 max-w-2xl">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for withdrawals, ads, offers…"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-11 py-4 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
            />
          </label>
        </div>
      </Section>

      <Section className="!pt-4">
        <div className="mx-auto max-w-3xl">
          {filtered.length === 0 ? (
            <div className="glass rounded-2xl p-8 text-center">
              <HelpCircle className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-3 text-sm text-muted-foreground">
                No matches. Try a different keyword.
              </p>
            </div>
          ) : (
            <Accordion type="single" collapsible className="space-y-3">
              {filtered.map((f, i) => (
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
          )}
        </div>
      </Section>
    </div>
  );
}
