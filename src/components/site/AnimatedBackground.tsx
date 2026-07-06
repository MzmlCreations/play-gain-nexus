import { motion } from "framer-motion";

/**
 * Neumorphic ambient background — soft cool-grey clay surface with subtle
 * highlight/shadow blobs. Everything is molded from the same #E0E5EC base.
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: "#E0E5EC" }}
    >
      {/* Very soft light source (top-left) */}
      <div
        className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.9), rgba(255,255,255,0) 60%)",
          filter: "blur(60px)",
        }}
      />
      {/* Cool shadow pool (bottom-right) */}
      <div
        className="absolute -bottom-40 -right-40 h-[40rem] w-[40rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(163,177,198,0.35), rgba(163,177,198,0) 60%)",
          filter: "blur(80px)",
        }}
      />

      {/* Two subtle violet/teal color hints for warmth (kept very low opacity) */}
      <motion.div
        className="absolute top-1/3 left-1/4 h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(108,99,255,0.10), transparent 65%)",
          filter: "blur(60px)",
        }}
        animate={{ y: [0, 30, 0], x: [0, 20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/3 h-[28rem] w-[28rem] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(56,178,172,0.10), transparent 65%)",
          filter: "blur(70px)",
        }}
        animate={{ y: [0, -30, 0], x: [0, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
