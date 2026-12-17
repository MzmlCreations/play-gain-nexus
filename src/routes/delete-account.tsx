import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Trash2, Smartphone, Mail, Database, Archive, Clock } from "lucide-react";

export const Route = createFileRoute("/delete-account")({
  head: () => ({
    meta: [
      { title: "Delete Your Account | Coins Hub" },
      {
        name: "description",
        content:
          "How to delete your Coins Hub account and associated data, from inside the app or by email, and what is deleted or retained.",
      },
      { property: "og:title", content: "Delete Your Account | Coins Hub" },
      { property: "og:url", content: "/delete-account" },
      {
        property: "og:description",
        content: "Request deletion of your Coins Hub account and data.",
      },
    ],
    links: [{ rel: "canonical", href: "/delete-account" }],
  }),
  component: DeleteAccountPage,
});

const SUPPORT_EMAIL = "support@coinshub.live";

function DeleteAccountPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground">
          <Trash2 className="h-3.5 w-3.5 text-accent" /> Account &amp; Data
        </div>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          Delete your <span className="text-gradient">Coins Hub</span> account
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This page explains how to request deletion of your Coins Hub account and the data
          associated with it. Coins Hub is published by Coins Hub LLC.
        </p>
      </motion.div>

      <div className="mt-12 space-y-6">
        <Block icon={Smartphone} title="Option 1: Delete from inside the app (fastest)">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Open the Coins Hub app and sign in.</li>
            <li>
              Go to the <strong>Profile</strong> tab.
            </li>
            <li>
              Tap <strong>Delete Account</strong>.
            </li>
            <li>
              Type <strong>DELETE</strong>, confirm with your password (or your Google account), and
              tap <strong>Delete my account</strong>.
            </li>
          </ol>
          <p className="mt-3">
            Your account is deleted immediately. You are signed out and the account cannot be
            recovered.
          </p>
        </Block>

        <Block icon={Mail} title="Option 2: Request deletion by email (no app needed)">
          <p>
            If you can no longer open the app or have uninstalled it, email{" "}
            <a className="font-semibold text-primary underline" href={`mailto:${SUPPORT_EMAIL}`}>
              {SUPPORT_EMAIL}
            </a>{" "}
            from the email address registered on your account with the subject{" "}
            <strong>"Delete my Coins Hub account"</strong>. We will verify the request and delete your
            account within <strong>30 days</strong>. You do not need to reinstall the app.
          </p>
        </Block>

        <Block icon={Database} title="What is deleted">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Your sign-in account and registered email address</li>
            <li>Your profile, display name and date of birth</li>
            <li>Your coin balance and earnings totals (unredeemed coins are forfeited)</li>
            <li>Your device and login records</li>
            <li>Your daily-bonus history and referral record</li>
          </ul>
        </Block>

        <Block icon={Archive} title="What we retain, and why">
          <p>
            To prevent fraud, keep accurate accounting and comply with the law, we keep a limited
            set of records that no longer link to a live account:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>Reward and withdrawal transaction records</li>
            <li>Fraud-prevention and security audit logs</li>
          </ul>
          <p className="mt-3">
            These are retained only as long as needed for those purposes. See our{" "}
            <a className="font-semibold text-primary underline" href="/privacy#retention">
              Privacy Policy
            </a>{" "}
            for details.
          </p>
        </Block>

        <Block icon={Clock} title="Before you delete">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              If you have a withdrawal that is still pending, wait until it is processed. Deletion is
              blocked while a withdrawal is pending.
            </li>
            <li>Redeem any coins you want to keep. Deletion cannot be undone.</li>
          </ul>
        </Block>
      </div>
    </div>
  );
}

function Block({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Trash2;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      className="glass gradient-border rounded-2xl p-6 sm:p-8"
    >
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <h2 className="font-display text-xl font-bold">{title}</h2>
      </div>
      <div className="mt-4 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </motion.section>
  );
}
