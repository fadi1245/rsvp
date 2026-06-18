import { COLORS } from "../../../utils";

function ScrollOrnament() {
  return (
    <div style={{ textAlign: "center", margin: "8px 0" }}>
      <svg viewBox="0 0 200 28" width="180" height="26">
        <g fill="none" stroke={COLORS.blue} strokeWidth="0.85" opacity="0.48">
          <path d="M12 14 Q60 3 100 14 Q140 25 188 14" /><path d="M12 14 Q60 25 100 14 Q140 3 188 14" />
          <path d="M10 14 C1 7 1 21 10 14" fill={COLORS.blue} opacity="0.28" /><path d="M190 14 C199 7 199 21 190 14" fill={COLORS.blue} opacity="0.28" />
          <path d="M97 10 L100 6 L103 10 L100 14 Z" fill={COLORS.blue} opacity="0.42" />
          <ellipse cx="52" cy="8" rx="5" ry="2" transform="rotate(-18 52 8)" fill={COLORS.green} opacity="0.3" />
          <ellipse cx="148" cy="20" rx="5" ry="2" transform="rotate(18 148 20)" fill={COLORS.green} opacity="0.3" />
          <ellipse cx="70" cy="20" rx="4" ry="1.7" transform="rotate(24 70 20)" fill={COLORS.green} opacity="0.26" />
          <ellipse cx="130" cy="8" rx="4" ry="1.7" transform="rotate(-24 130 8)" fill={COLORS.green} opacity="0.26" />
        </g>
      </svg>
    </div>
  );
}

export default ScrollOrnament