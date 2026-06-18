import { useId } from "react";
import { COLORS } from "../../../utils";


function HStrip({ pos }) {
  const reactId = useId(), safeId = `hs-${pos}-${reactId.replace(/:/g, "")}`;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, [pos]: 0, height: 28, overflow: "hidden", pointerEvents: "none", zIndex: 2 }}>
      <svg height="28" width="100%">
        <defs>
          <pattern id={safeId} width="52" height="28" patternUnits="userSpaceOnUse">
            <g fill="none" stroke={COLORS.blue} strokeWidth="0.6" opacity="0.38">
              <path d="M0 14 Q13 7 26 14 Q39 21 52 14" />
              <ellipse cx="9" cy="8" rx="4.5" ry="1.8" transform="rotate(-35 9 8)" fill={COLORS.blue} opacity="0.25" />
              <ellipse cx="43" cy="20" rx="4.5" ry="1.8" transform="rotate(35 43 20)" fill={COLORS.blue} opacity="0.25" />
              <ellipse cx="11" cy="20" rx="3.8" ry="1.5" transform="rotate(12 11 20)" fill={COLORS.green} opacity="0.24" />
              <ellipse cx="41" cy="8" rx="3.8" ry="1.5" transform="rotate(-12 41 8)" fill={COLORS.green} opacity="0.24" />
              <circle cx="26" cy="14" r="2.2" fill={COLORS.blue} opacity="0.18" />
            </g>
            <line x1="0" y1={pos === "top" ? 27 : 1} x2="52" y2={pos === "top" ? 27 : 1} stroke={COLORS.blue} strokeWidth="0.4" opacity="0.22" />
          </pattern>
        </defs>
        <rect height="28" width="100%" fill={`url(#${safeId})`} />
      </svg>
    </div>
  );
}

export default HStrip