import { COLORS, WEDDING } from "../../../utils";
import { ScrollReveal } from "../../common";

function Footer() {
  return (
    <footer style={{ background: COLORS.cream2, borderTop: `1px solid ${COLORS.border}`, padding: "80px 24px 60px", textAlign: "center", width: "100vw", position: "relative", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw" }}>
      <ScrollReveal direction="up">
        <div style={{ marginBottom: 24, color: COLORS.lblue, opacity: 0.6, fontSize: "1.2rem" }}>✧</div>
        
        <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", color: COLORS.navy, marginBottom: 8, letterSpacing: "0.05em" }}>
          {WEDDING.brideName} <span style={{ fontStyle: "italic", color: COLORS.lblue }}>&amp;</span> {WEDDING.groomName}
        </p>
        
        <p style={{ color: COLORS.lblue, fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 6 }}>
          {WEDDING.fullDate}
        </p>
        
        <p style={{ color: COLORS.lblue, fontSize: "0.75rem", letterSpacing: "0.12em", marginBottom: 30 }}>
          {WEDDING.hijriDate}
        </p>
        
        <p style={{ color: COLORS.navy, fontSize: "0.85rem", marginTop: 24, fontStyle: "italic", fontFamily: "'EB Garamond', serif", opacity: 0.8 }}>
          Sharing the happiness:<br/> 
          <span style={{ fontSize: "0.95rem", display: "inline-block", marginTop: 8 }}>{WEDDING.sharingFamilies}</span>
        </p>
      </ScrollReveal>
    </footer>
  );
}

export default Footer