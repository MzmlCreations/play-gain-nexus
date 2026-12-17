import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, MapPin, Building2, Clock, Send, HelpCircle } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Support | Coins Hub" },
      {
        name: "description",
        content:
          "Get in touch with the Coins Hub support team. Email us, find our address, business hours, and read common questions.",
      },
      { property: "og:title", content: "Contact & Support | Coins Hub" },
      { property: "og:url", content: "/contact" },
      {
        property: "og:description",
        content: "Reach the Coins Hub support team.",
      },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-32 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="mx-auto inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground">
          <Mail className="h-3.5 w-3.5 text-accent" /> We're here to help
        </div>
        <h1 className="mt-4 font-display text-4xl font-extrabold sm:text-5xl">
          Get in <span className="text-gradient">touch</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Questions, feedback, or a partnership idea? Send us a message and we'll get
          back to you within one business day.
        </p>
      </motion.div>

      <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        {/* Left column */}
        <div className="space-y-4">
          <InfoCard icon={Mail} title="Support Email">
            <a href="mailto:support@coinshub.live" className="text-primary underline">
              support@coinshub.live
            </a>
          </InfoCard>
          <InfoCard icon={Building2} title="Company">
            Coins Hub LLC
          </InfoCard>
          <InfoCard icon={MapPin} title="Address">
            1021 E Lincolnway, Unit #1813
            <br />
            Cheyenne, WY 82001
          </InfoCard>
          <InfoCard icon={Clock} title="Business Hours">
            Mon to Fri · 9:00 to 18:00 (UTC)
            <br />
            Weekend: limited support
          </InfoCard>
        </div>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 4000);
          }}
          className="glass-strong space-y-4 rounded-3xl p-6 sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" placeholder="Alex Rivera" />
            <Field label="Email" name="email" type="email" placeholder="you@email.com" />
          </div>
          <Field label="Subject" name="subject" placeholder="How can we help?" />
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
              Message
            </label>
            <textarea
              required
              rows={6}
              placeholder="Tell us a bit more…"
              className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:scale-[1.01]"
          >
            <Send className="h-4 w-4" />
            {submitted ? "Message sent, thank you!" : "Send message"}
          </button>
        </motion.form>
      </div>

      {/* FAQ */}
      <div className="mt-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-muted-foreground">
            <HelpCircle className="h-3.5 w-3.5 text-accent" /> Quick help
          </div>
          <h2 className="mt-3 font-display text-3xl font-extrabold">
            Common <span className="text-gradient">questions</span>
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[
            {
              q: "How long until I get a reply?",
              a: "Most messages are answered within one business day.",
            },
            {
              q: "I didn't receive my coins for an offer",
              a: "Include the offer name and screenshot, we'll investigate with the partner.",
            },
            {
              q: "How do I delete my account?",
              a: "Email support@coinshub.live from your registered address and we'll process it within 30 days.",
            },
            {
              q: "Do you offer partnerships?",
              a: "Absolutely, reach us with a short pitch and we'll route it to the right team.",
            },
          ].map((f) => (
            <div key={f.q} className="glass gradient-border rounded-2xl p-5">
              <p className="font-display text-base font-bold">{f.q}</p>
              <p className="mt-1.5 text-sm text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Mail;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass gradient-border rounded-2xl p-5">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <Icon className="h-5 w-5 text-white" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </p>
          <div className="mt-1 text-sm">{children}</div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
        {label}
      </label>
      <input
        required
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-primary/50"
      />
    </div>
  );
}
