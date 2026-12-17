import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Scale,
  UserCheck,
  ShieldCheck,
  Wallet,
  AlertTriangle,
  Ban,
  BookOpen,
  ShieldAlert,
  Coins,
  FileText,
} from "lucide-react";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Coins Hub" },
      {
        name: "description",
        content:
          "Coins Hub Terms & Conditions, user eligibility, fair use, reward rules, withdrawal policy, fraud prevention, account suspension, IP and liability.",
      },
      { property: "og:title", content: "Terms & Conditions | Coins Hub" },
      { property: "og:url", content: "/terms" },
      { property: "og:description", content: "The rules that keep Coins Hub fair for everyone." },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: TermsPage,
});

const sections = [
  { id: "eligibility", title: "User Eligibility", icon: UserCheck },
  { id: "fair-use", title: "Fair Use Policy", icon: ShieldCheck },
  { id: "rewards", title: "Reward Rules", icon: Coins },
  { id: "withdrawal", title: "Withdrawal Policy", icon: Wallet },
  { id: "fraud", title: "Fraud Prevention", icon: ShieldAlert },
  { id: "suspension", title: "Account Suspension", icon: Ban },
  { id: "ip", title: "Intellectual Property", icon: BookOpen },
  { id: "liability", title: "Limitation of Liability", icon: AlertTriangle },
];

function TermsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground">
          <Scale className="h-3.5 w-3.5 text-accent" /> Legal
        </div>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          Terms & <span className="text-gradient">Conditions</span>
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">Last Updated: December 10, 2026</p>
      </motion.div>

      <div className="mt-14 grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="glass-strong rounded-2xl p-4">
            <p className="mb-3 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Sections
            </p>
            <nav className="flex flex-col gap-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-primary/10 hover:text-primary"
                >
                  <s.icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{s.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <div className="space-y-6">
          <Callout>
            By using Coins Hub, you agree to these Terms & Conditions. Please read them
            carefully, they define your rights and responsibilities as a user, and ours
            as a service provider.
          </Callout>

          <Card id="eligibility" icon={UserCheck} title="User Eligibility">
            <p>
              You must be at least <strong className="text-foreground">18 years old</strong> to
              use Coins Hub. Only one account per person and one account per device is
              allowed. You must provide accurate registration information and keep it up
              to date.
            </p>
          </Card>

          <Card id="fair-use" icon={ShieldCheck} title="Fair Use Policy">
            <ul className="list-disc pl-5 space-y-1">
              <li>No bots, auto-clickers, emulators, or scripting tools of any kind.</li>
              <li>No use of VPNs, proxies or geo-spoofing to change your country tier.</li>
              <li>No fake information, duplicate accounts, or shared accounts.</li>
              <li>Complete offers and surveys honestly and in good faith.</li>
            </ul>
          </Card>

          <Card id="rewards" icon={Coins} title="Reward Rules">
            <p>
              Coins are earned only through completed activities recognized by our
              partners. Coin values depend on your country tier and the specific ad or
              offer. Coins have no cash value until redeemed, may not be transferred, sold
              or gifted, and may be adjusted by us if fraudulent activity is detected.
            </p>
          </Card>

          <Card id="withdrawal" icon={Wallet} title="Withdrawal Policy">
            <p>
              Withdrawals require a minimum balance of <strong className="text-foreground">5,000 coins ($5)</strong>.
              The maximum withdrawal is <strong className="text-foreground">$500 per user per month</strong>.
            </p>
            <p>
              Your <strong className="text-foreground">first withdrawal</strong> requires a longer
              processing period: coins earned in a given month become available for
              withdrawal two months later. All subsequent withdrawals follow the regular
              monthly schedule, coins earned in a month become available on the 15th of
              the following month.
            </p>
            <p>
              Requests are accepted between the 1st and 7th of each month, reviewed
              between the 8th and 14th, and processed on the 15th.
            </p>
            <p>
              In practice, payouts usually arrive about{" "}
              <strong className="text-foreground">45–60 days</strong> after the coins are
              earned, because we pay out after our advertising partners pay us.
            </p>
          </Card>

          <Card id="fraud" icon={ShieldAlert} title="Fraud Prevention">
            <p>
              We use automated and manual systems to detect fraudulent behavior including
              bot activity, farming, chargebacks, and abuse of ad or offer networks. We
              reserve the right to hold, review or cancel any transaction that appears
              fraudulent. Repeated or severe violations result in permanent account
              termination and forfeiture of all coins.
            </p>
          </Card>

          <Card id="suspension" icon={Ban} title="Account Suspension">
            <p>
              We may suspend or terminate accounts at our discretion for violations of
              these Terms. Users may appeal a suspension by contacting{" "}
              <a href="mailto:support@coinshub.live" className="text-primary underline">
                support@coinshub.live
              </a>{" "}
              within 30 days.
            </p>
          </Card>

          <Card id="ip" icon={BookOpen} title="Intellectual Property">
            <p>
              All Coins Hub content, branding, games, artwork, code and trademarks are
              owned by Coins Hub LLC or its licensors. You may not copy, modify,
              distribute or create derivative works without written permission.
            </p>
          </Card>

          <Card id="liability" icon={AlertTriangle} title="Limitation of Liability">
            <p>
              Coins Hub is provided "as is" without warranties of any kind. To the maximum
              extent permitted by law, Coins Hub LLC is not liable for indirect,
              incidental, or consequential damages arising from your use of the service.
              Our total liability shall not exceed the amount you have received from us in
              the previous 12 months.
            </p>
          </Card>

          <div className="glass rounded-2xl p-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2 text-foreground">
              <FileText className="h-4 w-4" />
              <p className="font-semibold">Questions about these terms?</p>
            </div>
            <p className="mt-2">
              Email us at{" "}
              <a href="mailto:support@coinshub.live" className="text-primary underline">
                support@coinshub.live
              </a>{" "}
             , Coins Hub LLC, 1021 E Lincolnway, Unit #1813, Cheyenne, WY 82001.
            </p>
          </div>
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
  icon: typeof Scale;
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
    <div className="glass-strong rounded-2xl border-l-4 border-primary p-5 text-sm text-foreground/90">
      {children}
    </div>
  );
}
