export function Paperclip({ size = 20 }: { size?: number }) {
  // 12x12 pixel paperclip
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      style={{ imageRendering: "pixelated" }}
      aria-hidden="true"
    >
      {/* outer silver */}
      <rect x="4" y="1" width="4" height="1" fill="#1a1a1a" />
      <rect x="3" y="2" width="1" height="7" fill="#1a1a1a" />
      <rect x="8" y="2" width="1" height="8" fill="#1a1a1a" />
      <rect x="4" y="9" width="4" height="1" fill="#1a1a1a" />
      <rect x="4" y="2" width="4" height="1" fill="#c8c8d0" />
      <rect x="4" y="3" width="1" height="6" fill="#c8c8d0" />
      <rect x="7" y="3" width="1" height="7" fill="#c8c8d0" />
      {/* inner loop */}
      <rect x="5" y="4" width="2" height="1" fill="#1a1a1a" />
      <rect x="5" y="5" width="1" height="3" fill="#1a1a1a" />
      <rect x="6" y="8" width="1" height="1" fill="#1a1a1a" />
      {/* highlight */}
      <rect x="4" y="2" width="1" height="1" fill="#f4f4f8" />
    </svg>
  );
}
