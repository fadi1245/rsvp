import { useId } from "react";
import { COLORS } from "../../../utils";


function SideStrip({ side }) {
  const reactId = useId(), safeId = `ss-${side}-${reactId.replace(/:/g, "")}`;
  return (
    <div style={{ position: "absolute", top: 90, bottom: 90, [side]: 0, width: 28, overflow: "hidden", pointerEvents: "none", zIndex: 2 }}>
      <svg width="28" height="100%">
        <defs>
          <pattern id={safeId} width="28" height="52" patternUnits="userSpaceOnUse">
            <g fill="none" stroke={COLORS.blue} strokeWidth="0.6" opacity="0.38">
              <path d="M14 0 Q7 13 14 26 Q21 39 14 52" />
              <ellipse cx="8" cy="9" rx="4.5" ry="1.8" transform="rotate(-35 8 9)" fill={COLORS.blue} opacity="0.25" />
              <ellipse cx="20" cy="31" rx="4.5" ry="1.8" transform="rotate(35 20 31)" fill={COLORS.blue} opacity="0.25" />
              <ellipse cx="9" cy="24" rx="3.8" ry="1.5" transform="rotate(-12 9 24)" fill={COLORS.green} opacity="0.24" />
              <ellipse cx="20" cy="10" rx="3.8" ry="1.5" transform="rotate(12 20 10)" fill={COLORS.green} opacity="0.24" />
              <circle cx="14" cy="26" r="2.2" fill={COLORS.blue} opacity="0.18" />
            </g>
            <line x1={side === "left" ? 27 : 1} y1="0" x2={side === "left" ? 27 : 1} y2="52" stroke={COLORS.blue} strokeWidth="0.4" opacity="0.22" />
          </pattern>
        </defs>
        <rect width="28" height="100%" fill={`url(#${safeId})`} />
      </svg>
    </div>
  );
}

export default SideStrip