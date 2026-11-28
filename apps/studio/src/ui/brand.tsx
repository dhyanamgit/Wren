import { WREN_BIRD, WREN_EMBER, WREN_INK, WREN_TILE } from "./wren-art.ts";

/** The Wren mark: matte ember wren on an ink tile (same artwork as assets/brand/wren.svg). */
export function WrenMark({ size = 28, tile = true }: { size?: number; tile?: boolean }) {
  return (
    <svg width={size} height={size} viewBox={tile ? "0 0 1024 1024" : "190 262 644 512"} aria-hidden className={`wren-mark${tile ? "" : " wren-mark--bare"}`}>
      {tile && <path d={WREN_TILE} fill={WREN_INK} />}
      <path d={WREN_BIRD} fill={WREN_EMBER} fillRule="evenodd" />
    </svg>
  );
}
