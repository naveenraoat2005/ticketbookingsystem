/**
 * Renders a deterministic QR-code-like SVG pattern based on the input string.
 * No external library needed — purely decorative but unique per booking.
 */
export default function QRCode({ data, size = 88 }) {
  const GRID = 11;

  // Deterministic hash so the same booking always renders the same pattern
  const hash = [...data].reduce(
    (acc, c) => ((acc * 31 + c.charCodeAt(0)) & 0xffffffff) >>> 0,
    0
  );

  const cells = Array.from({ length: GRID }, (_, r) =>
    Array.from({ length: GRID }, (_, c) => {
      // Always-on finder-pattern corners (top-left, top-right, bottom-left)
      if ((r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3)) return true;
      // Data cells driven by hash
      return ((hash >> ((r * GRID + c) % 32)) & 1) === 1;
    })
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${GRID} ${GRID}`}
      style={{ imageRendering: "pixelated", borderRadius: 4, display: "block" }}
    >
      <rect width={GRID} height={GRID} fill="white" />
      {cells.map((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#1a1a1a" />
          ) : null
        )
      )}
    </svg>
  );
}
