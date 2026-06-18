import {COLORS} from "../../../utils";
import ScrollReveal from "../ScrollReveal/ScrollReveal";

export function VenueMapButton() {
  const MAPS_URL = "https://maps.google.com/?q=Mass+Auditorium+Thrikkavu+Ponnani";

  return (
    <ScrollReveal direction="up" delay={0.2}>
      <div style={{ marginTop: 45, padding: "30px 24px", border: `1px solid ${COLORS.border}`, background: "rgba(255,255,255,0.45)", display: "inline-block", borderRadius: 4, width: "100%", maxWidth: 460, boxSizing: "border-box" }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", color: COLORS.navy, marginBottom: 6 }}>Finding Your Way</p>
        <p style={{ fontSize: "0.9rem", color: COLORS.lblue, marginBottom: 20, fontStyle: "italic" }}>Join us at Thrikkavu, Ponnani. Click below for live navigation routes.</p>
        <a 
          href={MAPS_URL} 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ display: "inline-block", textDecoration: "none", padding: "12px 32px", background: COLORS.navy, color: COLORS.cream, fontSize: "0.7rem", letterSpacing: "0.18em", textTransform: "uppercase", fontFamily: "'Cinzel', serif", transition: "all 0.3s" }}
          onMouseEnter={(e) => e.currentTarget.style.background = COLORS.blue}
          onMouseLeave={(e) => e.currentTarget.style.background = COLORS.navy}
        >
          📍 Open Google Maps
        </a>
      </div>
    </ScrollReveal>
  );
}