type PinColor = "red" | "blue" | "green" | "yellow";

const colors: Record<PinColor, { base: string; hi: string; shadow: string }> = {
  red: { base: "#e63946", hi: "#ff8a92", shadow: "#7a1c24" },
  blue: { base: "#3a5cff", hi: "#9bb0ff", shadow: "#1a2a8a" },
  green: { base: "#2bb673", hi: "#8aff9e", shadow: "#155c3a" },
  yellow: { base: "#ffd84d", hi: "#fff2a8", shadow: "#8a6f1a" },
};

export function Pin({ color = "red" }: { color?: PinColor }) {
  const c = colors[color];
  // 12x12 pixel pin rendered as inline SVG
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
      style={{ imageRendering: "pixelated" }}
    >
      {/* shadow */}
      <rect x="3" y="9" width="6" height="1" fill="#1a1a1a" opacity="0.35" />
      {/* base */}
      <rect x="3" y="2" width="6" height="6" fill={c.base} />
      <rect x="2" y="3" width="1" height="4" fill={c.base} />
      <rect x="9" y="3" width="1" height="4" fill={c.base} />
      <rect x="4" y="1" width="4" height="1" fill={c.base} />
      <rect x="4" y="8" width="4" height="1" fill={c.base} />
      {/* highlight */}
      <rect x="4" y="3" width="2" height="2" fill={c.hi} />
      {/* shadow side */}
      <rect x="7" y="6" width="2" height="2" fill={c.shadow} />
      <rect x="4" y="7" width="4" height="1" fill={c.shadow} />
      {/* outline */}
      <rect x="3" y="1" width="6" height="1" fill="#1a1a1a" />
      <rect x="3" y="8" width="6" height="1" fill="#1a1a1a" />
      <rect x="2" y="2" width="1" height="1" fill="#1a1a1a" />
      <rect x="9" y="2" width="1" height="1" fill="#1a1a1a" />
      <rect x="2" y="7" width="1" height="1" fill="#1a1a1a" />
      <rect x="9" y="7" width="1" height="1" fill="#1a1a1a" />
      <rect x="1" y="3" width="1" height="4" fill="#1a1a1a" />
      <rect x="10" y="3" width="1" height="4" fill="#1a1a1a" />
    </svg>
  );
}

export type { PinColor };
