/**
 * Neumorphic ambient background - static, GPU-cheap. Two soft radial gradients
 * painted directly on the base surface (no filter: blur, no JS animation).
 */
export function AnimatedBackground() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10"
      style={{
        backgroundColor: "#E0E5EC",
        backgroundImage: [
          "radial-gradient(600px circle at 10% 0%, rgba(255,255,255,0.7), transparent 60%)",
          "radial-gradient(700px circle at 90% 100%, rgba(163,177,198,0.28), transparent 60%)",
          "radial-gradient(500px circle at 30% 60%, rgba(108,99,255,0.08), transparent 65%)",
          "radial-gradient(500px circle at 75% 30%, rgba(56,178,172,0.08), transparent 65%)",
        ].join(","),
      }}
    />
  );
}

