import { COLORS } from "../../../utils";


function FloralCorner({ pos, size = 110 }) {
  const placement = { tl: { top: 0, left: 0 }, tr: { top: 0, right: 0 }, bl: { bottom: 0, left: 0 }, br: { bottom: 0, right: 0 } }[pos];
  const sx = pos === "tr" || pos === "br" ? -1 : 1, sy = pos === "bl" || pos === "br" ? -1 : 1;
  return (
    <div style={{ position: "absolute", width: size, height: size, pointerEvents: "none", zIndex: 2, ...placement }}>
      <svg viewBox="0 0 110 110" width={size} height={size} style={{ transform: `scale(${sx},${sy})`, transformOrigin: "center", display: "block" }}>
        <g fill="none" stroke={COLORS.blue} strokeWidth="0.7" opacity="0.5">
          <path d="M4 4 Q32 9 52 32 Q72 55 106 58" /><path d="M4 4 Q9 32 32 52 Q55 72 58 106" />
        </g>
        {[0, 51.4, 102.8, 154.2, 205.7, 257.1, 308.5].map((a, i) => {
          const cx = 20 + 6.5 * Math.cos((a * Math.PI) / 180), cy = 20 + 6.5 * Math.sin((a * Math.PI) / 180);
          return <ellipse key={i} cx={cx} cy={cy} rx="3.8" ry="1.8" transform={`rotate(${a} ${cx} ${cy})`} fill={COLORS.blue} opacity="0.32" />;
        })}
        <circle cx="20" cy="20" r="2.8" fill={COLORS.blue} opacity="0.45" /><circle cx="20" cy="20" r="1.1" fill={COLORS.cream} opacity="0.9" />
        {[[38, 13], [13, 38], [56, 38], [38, 56], [72, 52], [52, 72]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="2.2" fill={COLORS.blue} opacity="0.18" />)}
        {[[30, 30, 45], [18, 52, 80], [52, 18, 10], [64, 64, 45], [16, 66, 82], [66, 16, 8]].map(([cx, cy, rot], i) => <ellipse key={i} cx={cx} cy={cy} rx="4.5" ry="1.8" transform={`rotate(${rot} ${cx} ${cy})`} fill={COLORS.green} opacity="0.3" />)}
        <line x1="2" y1="3" x2="2" y2="107" stroke={COLORS.blue} strokeWidth="0.45" opacity="0.28" /><line x1="3" y1="2" x2="107" y2="2" stroke={COLORS.blue} strokeWidth="0.45" opacity="0.28" />
      </svg>
    </div>
  );
}

export default FloralCorner