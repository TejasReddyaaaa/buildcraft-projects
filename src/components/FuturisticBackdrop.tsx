export function FuturisticBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#05070B]"
    >
      {/* Top atmospheric emerald-cyan light field */}
      <div
        className="absolute -top-[22%] left-1/2 -translate-x-1/2 w-[1200px] h-[640px] rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(16, 185, 129, 0.14) 0%, rgba(14, 116, 144, 0.09) 38%, rgba(5, 7, 11, 0) 72%)',
        }}
      />

      {/* Right deep cyan horizon bloom */}
      <div
        className="absolute top-[28%] -right-[14%] w-[720px] h-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at center, rgba(56, 189, 248, 0.09) 0%, rgba(5, 7, 11, 0) 68%)',
        }}
      />

      {/* Bottom left emerald anchor glow */}
      <div
        className="absolute -bottom-[18%] -left-[12%] w-[760px] h-[640px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at center, rgba(16, 185, 129, 0.08) 0%, rgba(5, 7, 11, 0) 70%)',
        }}
      />

      {/* Architectural precision coordinate grid with soft radial vignette */}
      <div
        className="absolute inset-0 futuristic-grid-bg opacity-70"
        style={{
          maskImage:
            'radial-gradient(ellipse 85% 68% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 68%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 68% at 50% 24%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.25) 68%, transparent 100%)',
        }}
      />

      {/* Subtle architectural orbital telemetry arcs */}
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMin slice"
        viewBox="0 0 1440 900"
      >
        <circle
          cx="1120"
          cy="280"
          r="340"
          fill="none"
          stroke="rgba(56, 189, 248, 0.08)"
          strokeWidth="1"
        />
        <circle
          cx="1120"
          cy="280"
          r="490"
          fill="none"
          stroke="rgba(16, 185, 129, 0.06)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <line
          x1="0"
          y1="620"
          x2="1440"
          y2="620"
          stroke="rgba(255, 255, 255, 0.03)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
