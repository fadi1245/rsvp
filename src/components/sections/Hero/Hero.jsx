import mainWeddingImage from "../../../assets/images/hero/mainphoto.jpeg";
import greetingphoto from "../../../assets/images/decorative/caligra3.png";

import { COLORS, WEDDING } from "../../../utils";

import {
  FloralCorner,
  SideStrip,
  HStrip,
  ScrollOrnament,
  FadeIn,
} from "../../common";

function Hero({ onRsvpClick }) {
  return (
    <section style={{ position: "relative", minHeight: "100vh", width: "100vw", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      {/* Background Image — Fully stretched */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", backgroundImage: `url(${mainWeddingImage})`, backgroundSize: "cover", backgroundPosition: "center" }} />
      {/* Color Overlay — Fully stretched */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(247,243,234,0.75)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "radial-gradient(ellipse at center, transparent 35%, rgba(45,74,122,0.15) 100%)" }} />

      <FloralCorner pos="tl" size={130} />
      <FloralCorner pos="tr" size={130} />
      <FloralCorner pos="bl" size={130} />
      <FloralCorner pos="br" size={130} />
      <SideStrip side="left" />
      <SideStrip side="right" />
      <HStrip pos="top" />
      <HStrip pos="bottom" />

      <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "15px 32px 40px" }}>
        <FadeIn delay={100}>
          <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: 10,
              }}
            >
              <img
                src={greetingphoto}
                alt="Family"
                style={{
                  width: "100%",
                  maxWidth: "120px",
                  height: "auto",
                  display: "block",
                }}
              />
            </div>       
             </FadeIn>

        <FadeIn delay={200}>
          <p style={{ color: COLORS.blue, fontSize: "0.88rem", lineHeight: 1.75, marginBottom: 18, fontStyle: "italic", fontFamily: "'EB Garamond', serif" }}>
            {WEDDING.brideParents}<br />{WEDDING.brideAddress}
          </p>
        </FadeIn>

        <FadeIn delay={270}>
          <p style={{ color: COLORS.lblue, fontSize: "0.84rem", fontStyle: "italic", fontFamily: "'EB Garamond', serif", marginBottom: 14 }}>cordially invite you to the marriage of their daughter</p>
        </FadeIn>

        <FadeIn delay={360}>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.8rem, 8vw, 5.5rem)", fontWeight: 400, lineHeight: 1.08, color: COLORS.navy, margin: "0 0 2px" }}>{WEDDING.brideName}</h1>
        </FadeIn>

        <FadeIn delay={430}>
          <ScrollOrnament />
        </FadeIn>

        <FadeIn delay={500}>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.8rem, 8vw, 5.5rem)", fontWeight: 400, lineHeight: 1.08, color: COLORS.navy, marginBottom: 6 }}>{WEDDING.groomName}</h1>
        </FadeIn>

        <FadeIn delay={580}>
          <p style={{ color: COLORS.blue, fontSize: "0.88rem", lineHeight: 1.75, marginTop: 10, fontStyle: "italic", fontFamily: "'EB Garamond', serif" }}>
            {WEDDING.groomParents}<br />{WEDDING.groomAddress}
          </p>
        </FadeIn>

        <FadeIn delay={680}></FadeIn>

        <FadeIn delay={780}>
          <p style={{ color: COLORS.lblue, letterSpacing: "0.18em", fontSize: "0.8rem", marginBottom: 4, marginTop: 20 }}>{WEDDING.fullDate}</p>
          <p style={{ color: COLORS.lblue, fontSize: "0.75rem", letterSpacing: "0.12em" }}>{WEDDING.hijriDate}</p>
        </FadeIn>

        <FadeIn delay={920}>
          <button
            onClick={onRsvpClick}
            style={{ marginTop: 36, padding: "12px 40px", border: `1px solid ${COLORS.navy}`, color: COLORS.navy, background: "rgba(247,243,234,0.55)", fontSize: "0.74rem", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Cinzel', serif", transition: "all 0.26s" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = COLORS.navy; e.currentTarget.style.color = COLORS.cream; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(247,243,234,0.55)"; e.currentTarget.style.color = COLORS.navy; }}
          >
            Join Us
          </button>
        </FadeIn>
      </div>

      <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", opacity: 0.45 }}>
        <div style={{ width: 1, height: 40, background: COLORS.blue, animation: "pulse 2s ease infinite" }} />
      </div>
    </section>
  );
}

export default Hero