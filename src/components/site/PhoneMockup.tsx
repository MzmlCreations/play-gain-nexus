import { motion } from "framer-motion";
import { Coins, Gamepad2, Gift, Trophy, Zap, Star } from "lucide-react";

export function PhoneMockup() {
  return (
    <div className="relative mx-auto h-[560px] w-[280px] sm:h-[620px] sm:w-[310px]">
      {/* Glow */}
      <div className="absolute inset-0 -z-10 rounded-[3rem] bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/30 blur-3xl" />

      {/* Floating icons around phone */}
      <FloatingIcon icon={Coins} className="top-4 -left-10 text-warning" delay={0} />
      <FloatingIcon icon={Gift} className="top-20 -right-12 text-accent" delay={0.6} />
      <FloatingIcon icon={Gamepad2} className="bottom-32 -left-14 text-secondary" delay={1.2} />
      <FloatingIcon icon={Trophy} className="bottom-8 -right-10 text-warning" delay={1.8} />
      <FloatingIcon icon={Zap} className="top-1/2 -left-16 text-primary" delay={2.4} />
      <FloatingIcon icon={Star} className="top-2 right-2 text-accent" delay={3} />

      {/* Phone */}
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full rounded-[3rem] border border-white/10 bg-gradient-to-b from-white/10 to-white/[0.02] p-3 shadow-2xl backdrop-blur-xl"
      >
        <div className="absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-black/80" />
        <div className="relative h-full w-full overflow-hidden rounded-[2.4rem] bg-gradient-to-b from-[#111827] to-[#070B14]">
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-semibold text-white/80">
            <span>9:41</span>
            <span className="flex gap-1">
              <span>●●●●</span>
            </span>
          </div>

          {/* Balance card */}
          <div className="mx-4 mt-6 rounded-2xl bg-gradient-to-br from-primary to-secondary p-4 shadow-glow">
            <p className="text-[10px] font-medium text-white/70">Total balance</p>
            <div className="mt-1 flex items-center gap-2">
              <Coins className="h-5 w-5 text-warning" />
              <motion.p
                className="font-display text-2xl font-extrabold text-white"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                12,847
              </motion.p>
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-white/80">
              <span>Today +240</span>
              <span>≈ $12.84</span>
            </div>
          </div>

          {/* Quick actions */}
          <div className="mx-4 mt-4 grid grid-cols-4 gap-2">
            {[
              { icon: Gamepad2, label: "Games", c: "from-primary to-secondary" },
              { icon: Gift, label: "Rewards", c: "from-accent to-secondary" },
              { icon: Trophy, label: "Tasks", c: "from-warning to-primary" },
              { icon: Zap, label: "Ads", c: "from-secondary to-accent" },
            ].map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex flex-col items-center gap-1 rounded-xl bg-white/5 p-2"
              >
                <div className={`grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br ${a.c}`}>
                  <a.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-[9px] text-white/70">{a.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Recent activity */}
          <div className="mx-4 mt-4">
            <p className="text-[10px] font-semibold text-white/60">RECENT ACTIVITY</p>
            <div className="mt-2 space-y-2">
              {[
                { title: "Puzzle Kingdom", pts: "+120", c: "text-accent" },
                { title: "Survey completed", pts: "+80", c: "text-accent" },
                { title: "Rewarded video", pts: "+15", c: "text-accent" },
                { title: "Daily check-in", pts: "+50", c: "text-accent" },
              ].map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2"
                >
                  <span className="text-[10px] text-white/80">{r.title}</span>
                  <span className={`text-[10px] font-bold ${r.c}`}>{r.pts}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Reward popup */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.4, type: "spring" }}
            className="absolute bottom-6 left-1/2 w-11/12 -translate-x-1/2 rounded-2xl bg-gradient-to-r from-accent to-secondary p-3 shadow-glow-accent"
          >
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/20">
                <Gift className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white">Reward unlocked!</p>
                <p className="text-[9px] text-white/80">Redeem 500 coins for $5 PayPal</p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function FloatingIcon({
  icon: Icon,
  className,
  delay = 0,
}: {
  icon: typeof Coins;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute grid h-12 w-12 place-items-center rounded-2xl glass-strong shadow-glow ${className ?? ""}`}
      animate={{ y: [0, -12, 0], rotate: [0, 6, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <Icon className="h-5 w-5" />
    </motion.div>
  );
}
