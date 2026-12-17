import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Shield,
  FileText,
  Database,
  Share2,
  Globe,
  Baby,
  Lock,
  Clock,
  Cookie,
  Bell,
  Link2,
  Mail,
  Users,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Coins Hub" },
      {
        name: "description",
        content:
          "Coins Hub Privacy Policy, what data we collect, how we use it, third-party providers, GDPR and CCPA rights.",
      },
      { property: "og:title", content: "Privacy Policy | Coins Hub" },
      { property: "og:url", content: "/privacy" },
      {
        property: "og:description",
        content:
          "Read the Coins Hub Privacy Policy, no deposits, no gambling. Learn how we protect your data.",
      },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

const sections = [
  { id: "info-collect", title: "Information We Collect", icon: Database },
  { id: "how-use", title: "How We Use Information", icon: FileText },
  { id: "third-party", title: "Third Party Services", icon: Share2 },
  { id: "data-sharing", title: "Data Sharing", icon: Users },
  { id: "gdpr", title: "GDPR Rights", icon: ShieldCheck },
  { id: "ccpa", title: "CCPA Rights", icon: ShieldCheck },
  { id: "security", title: "Data Security", icon: Lock },
  { id: "retention", title: "Data Retention", icon: Clock },
  { id: "children", title: "Children's Privacy (18+)", icon: Baby },
  { id: "international", title: "International Transfers", icon: Globe },
  { id: "links", title: "Third Party Links", icon: Link2 },
  { id: "dnt", title: "Do Not Track", icon: Bell },
  { id: "updates", title: "Policy Updates", icon: RefreshCw },
  { id: "contact", title: "Contact Information", icon: Mail },
];

function PrivacyPage() {
  const [active, setActive] = useState(sections[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (!el) return;
      const o = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) setActive(s.id);
          });
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );
      o.observe(el);
      observers.push(o);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground">
          <Shield className="h-3.5 w-3.5 text-accent" /> Legal
        </div>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          Privacy <span className="text-gradient">Policy</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last Updated: January 15, 2026
        </p>
      </motion.div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* Sidebar TOC */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass-strong rounded-2xl p-4">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Table of contents
            </p>
            <nav className="flex flex-col gap-1 max-h-[70vh] overflow-y-auto">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition ${
                    active === s.id
                      ? "bg-gradient-to-r from-primary/30 to-secondary/20 text-white"
                      : "text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  }`}
                >
                  <s.icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{s.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="space-y-6">
          <Callout>
            Coins Hub does <strong className="text-foreground">not</strong> require users to
            deposit money, invest funds, purchase plans, or participate in gambling or
            betting. Users earn rewards only by engaging with free activities such as
            games, rewarded advertisements, surveys, and promotional offers provided by
            trusted partners.
          </Callout>

          <Card id="info-collect" icon={Database} title="Information We Collect">
            <p>We collect the minimum information required to operate Coins Hub:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Account information (email, username, profile settings)</li>
              <li>Device information (device model, OS version, unique identifiers)</li>
              <li>Usage data (games played, offers completed, ads viewed, coin balance)</li>
              <li>Approximate location (country / region) for offer targeting</li>
              <li>Diagnostic data (crash logs, performance metrics)</li>
            </ul>
          </Card>

          <Card id="how-use" icon={FileText} title="How We Use Information">
            <ul className="list-disc pl-5 space-y-1">
              <li>Provide, operate, and improve the Coins Hub service</li>
              <li>Credit coins for completed activities and process redemptions</li>
              <li>Prevent fraud, abuse and violation of our terms</li>
              <li>Personalize offers, surveys and rewarded video experiences</li>
              <li>Send transactional communications and important service updates</li>
            </ul>
          </Card>

          <Card id="third-party" icon={Share2} title="Third Party Services">
            <p>
              To deliver games, ads, surveys and offers, Coins Hub integrates with the
              following trusted third-party providers. Each partner has its own privacy
              policy governing the data they collect.
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {[
                "IronSource",
                "Tapjoy",
                "Unity Ads",
                "Pollfish",
                "AdGem",
                "Adscend Media",
                "CPALead",
                "Appen",
                "Clickworker",
                "SproutGigs",
                "Firebase Analytics",
                "Firebase Authentication",
                "Firebase Cloud Messaging",
              ].map((p) => (
                <div
                  key={p}
                  className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-sm"
                >
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  {p}
                </div>
              ))}
            </div>
          </Card>

          <Card id="data-sharing" icon={Users} title="Data Sharing">
            <p>
              We do not sell your personal information. We share limited data with the
              third-party providers listed above strictly to deliver the offers, ads,
              surveys and analytics that power the reward experience. Data may also be
              disclosed when required by law or to protect the rights and safety of our
              users.
            </p>
          </Card>

          <Card id="gdpr" icon={ShieldCheck} title="GDPR Rights (EEA / UK)">
            <p>
              If you are located in the European Economic Area or United Kingdom, you
              have the right to access, correct, delete, restrict, port and object to
              the processing of your personal data. To exercise these rights contact us
              at{" "}
              <a href="mailto:support@coinshub.live" className="text-primary underline">
                support@coinshub.live
              </a>
              .
            </p>
          </Card>

          <Card id="ccpa" icon={ShieldCheck} title="CCPA Rights (California)">
            <p>
              California residents may request disclosure of the personal information we
              collect, request deletion of that information, and opt-out of the sale of
              personal information. Coins Hub does not sell personal information as
              defined by CCPA.
            </p>
          </Card>

          <Card id="security" icon={Lock} title="Data Security">
            <p>
              We use industry-standard encryption in transit and at rest, secure
              authentication with Firebase Authentication, and least-privilege access
              controls. No online system is perfectly secure, but we work continuously
              to protect your information.
            </p>
          </Card>

          <Card id="retention" icon={Clock} title="Data Retention">
            <p>
              We retain account data for as long as your account is active. When you
              delete your account, personal data is removed within 30 days except where
              retention is required by law or for fraud prevention.
            </p>
            <p>
              Specifically, deleting your account removes your sign-in account, profile,
              coin balance, device and login records. We retain reward and withdrawal
              transaction records and fraud-prevention/security audit logs, which no
              longer link to a live account, for accounting, legal compliance and fraud
              prevention. You can delete your account in the app (Profile, then Delete
              Account) or request deletion at{" "}
              <a className="font-semibold text-primary underline" href="/delete-account">
                coinshub.live/delete-account
              </a>
              .
            </p>
          </Card>

          <Card id="children" icon={Baby} title="Children's Privacy (18+)">
            <p>
              Coins Hub is intended for users aged <strong>18 and older</strong>. We do
              not knowingly collect personal information from anyone under 18. If we
              discover such data, we will delete it promptly.
            </p>
          </Card>

          <Card id="international" icon={Globe} title="International Transfers">
            <p>
              Your data may be processed in the United States and other countries where
              our service providers operate. We use appropriate safeguards, including
              standard contractual clauses where required.
            </p>
          </Card>

          <Card id="links" icon={Link2} title="Third Party Links">
            <p>
              The app may contain links or integrations to third-party services. Their
              privacy practices are governed by their own policies, we encourage you to
              review them.
            </p>
          </Card>

          <Card id="dnt" icon={Bell} title="Do Not Track">
            <p>
              Some browsers offer a "Do Not Track" signal. Coins Hub does not currently
              respond to DNT signals, but we honor the opt-outs described in this
              policy.
            </p>
          </Card>

          <Card id="updates" icon={Cookie} title="Policy Updates">
            <p>
              We may update this Privacy Policy from time to time. Material changes will
              be announced in-app or by email. The "Last Updated" date at the top of
              this page always reflects the current version.
            </p>
          </Card>

          <Card id="contact" icon={Mail} title="Contact Information">
            <p>
              Questions about this policy or your data? Reach us at{" "}
              <a href="mailto:support@coinshub.live" className="text-primary underline">
                support@coinshub.live
              </a>
              .
            </p>
            <div className="mt-3 rounded-xl bg-white/5 p-4 text-sm">
              <p className="font-semibold text-foreground">Coins Hub LLC</p>
              <p className="text-muted-foreground">
                1021 E Lincolnway, Unit #1813
                <br />
                Cheyenne, WY 82001
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function Card({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: typeof Shield;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      className="glass gradient-border scroll-mt-28 rounded-2xl p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <h2 className="font-display text-xl font-bold sm:text-2xl">{title}</h2>
      </div>
      <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
        {children}
      </div>
    </motion.section>
  );
}

function Callout({ children }: { children: React.ReactNode }) {
  return (
    <div className="glass-strong rounded-2xl border-l-4 border-accent p-5 text-sm text-foreground/90">
      {children}
    </div>
  );
}
