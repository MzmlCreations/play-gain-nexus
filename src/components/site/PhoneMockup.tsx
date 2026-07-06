import { motion } from "framer-motion";
import { Coins, Gamepad2, Gift, Trophy, Zap, Star } from "lucide-react";

/**
 * Neumorphic phone mockup: the phone body is molded from the same clay as
 * the page; the screen is an extruded card with an inset well showing
 * app UI.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto h-[560px] w-[280px] sm:h-[620px] sm:w-[310px]">
      {/* Soft ambient wash behind phone */}
      <div
        className="absolute inset-0 -z-10 rounded-[3rem]"
        style={{
          background:
            "radial-gradient(circle at 30% 30%, rgba(108,99,255,0.18), transparent 60%), radial-gradient(circle at 70% 70%, rgba(56,178,172,0.15), transparent 60%)",
          filter: "blur(30px)",
        }}
      />

      <FloatingIcon icon={Coins} className="top-4 -left-10 text-[#F59E0B]" delay={0} />
      <FloatingIcon icon={Gift} className="top-20 -right-12 text-[#38B2AC]" delay={0.6} />
      <FloatingIcon icon={Gamepad2} className="bottom-32 -left-14 text-[#6C63FF]" delay={1.2} />
      <FloatingIcon icon={Trophy} className="bottom-8 -right-10 text-[#F59E0B]" delay={1.8} />
      <FloatingIcon icon={Zap} className="top-1/2 -left-16 text-[#6C63FF]" delay={2.4} />
      <FloatingIcon icon={Star} className="top-2 right-2 text-[#38B2AC]" delay={3} />

      {/* Phone body, neumorphic extrusion */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative h-full w-full rounded-[3rem] p-3"
        style={{
          background: "#E0E5EC",
          boxShadow:
            "18px 18px 36px rgba(163,177,198,0.7), -18px -18px 36px rgba(255,255,255,0.85)",
        }}
      >
        {/* Notch */}
        <div className="absolute left-1/2 top-3 z-20 h-6 w-24 -translate-x-1/2 rounded-b-2xl bg-[#3D4852]/85" />

        {/* Screen, inset well */}
        <div
          className="relative h-full w-full overflow-hidden rounded-[2.4rem]"
          style={{
            background: "#E0E5EC",
            boxShadow:
              "inset 8px 8px 16px rgba(163,177,198,0.55), inset -8px -8px 16px rgba(255,255,255,0.7)",
          }}
        >
          {/* Status bar */}
          <div className="flex items-center justify-between px-6 pt-4 text-[10px] font-semibold text-[#6B7280]">
            <span>9:41</span>
            <span className="flex gap-1"><span>●●●●</span></span>
          </div>

          {/* Balance card, extruded violet accent */}
          <div
            className="mx-4 mt-6 rounded-2xl p-4"
            style={{
              background: "linear-gradient(135deg, #6C63FF, #8B84FF)",
              boxShadow: "6px 6px 12px rgba(108,99,255,0.35), -4px -4px 10px rgba(255,255,255,0.6)",
            }}
          >
            <p className="text-[10px] font-medium text-white/85">Total balance</p>
            <div className="mt-1 flex items-center gap-2">
              <Coins className="h-5 w-5 text-[#FDE68A]" />
              <p className="font-display text-2xl font-extrabold text-white tracking-tight">
                12,847
              </p>
            </div>
            <div className="mt-3 flex justify-between text-[10px] text-white/85">
              <span>Today +240</span>
              <span>≈ $12.84</span>
            </div>
          </div>

          {/* Quick actions, small neumorphic tiles */}
          <div className="mx-4 mt-5 grid grid-cols-4 gap-2">
            {[
              { icon: Gamepad2, label: "Games", c: "#6C63FF" },
              { icon: Gift, label: "Rewards", c: "#38B2AC" },
              { icon: Trophy, label: "Tasks", c: "#F59E0B" },
              { icon: Zap, label: "Ads", c: "#8B84FF" },
            ].map((a, i) => (
              <motion.div
                key={a.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="flex flex-col items-center gap-1 rounded-xl p-2"
                style={{
                  background: "#E0E5EC",
                  boxShadow:
                    "4px 4px 8px rgba(163,177,198,0.55), -4px -4px 8px rgba(255,255,255,0.75)",
                }}
              >
                <div
                  className="grid h-8 w-8 place-items-center rounded-lg"
                  style={{
                    background: `linear-gradient(135deg, ${a.c}, ${a.c}CC)`,
                    boxShadow:
                      "inset 2px 2px 4px rgba(0,0,0,0.15), inset -2px -2px 4px rgba(255,255,255,0.25)",
                  }}
                >
                  <a.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-[9px] font-semibold text-[#3D4852]">{a.label}</span>
              </motion.div>
            ))}
          </div>

          {/* Recent activity */}
          <div className="mx-4 mt-5">
            <p className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">
              Recent activity
            </p>
            <div className="mt-2 space-y-2">
              {[
                { title: "Puzzle Kingdom", pts: "+120" },
                { title: "Survey completed", pts: "+80" },
                { title: "Rewarded video", pts: "+15" },
                { title: "Daily check-in", pts: "+50" },
              ].map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center justify-between rounded-lg px-3 py-2"
                  style={{
                    background: "#E0E5EC",
                    boxShadow:
                      "inset 3px 3px 6px rgba(163,177,198,0.5), inset -3px -3px 6px rgba(255,255,255,0.7)",
                  }}
                >
                  <span className="text-[10px] font-medium text-[#3D4852]">{r.title}</span>
                  <span className="text-[10px] font-bold text-[#38B2AC]">{r.pts}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Reward popup */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.4, type: "spring" }}
            className="absolute bottom-6 left-1/2 w-11/12 -translate-x-1/2 rounded-2xl p-3"
            style={{
              background: "linear-gradient(135deg, #38B2AC, #6C63FF)",
              boxShadow:
                "6px 6px 12px rgba(56,178,172,0.35), -4px -4px 10px rgba(255,255,255,0.6)",
            }}
          >
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/25">
                <Gift className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white">Reward unlocked!</p>
                <p className="text-[9px] text-white/85">Redeem 500 coins for $5 PayPal</p>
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
      className={`absolute grid h-12 w-12 place-items-center rounded-2xl will-change-transform ${className ?? ""}`}
      style={{
        background: "#E0E5EC",
        boxShadow:
          "6px 6px 12px rgba(163,177,198,0.65), -6px -6px 12px rgba(255,255,255,0.85)",
      }}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <Icon className="h-5 w-5" />
    </motion.div>

  );
}
