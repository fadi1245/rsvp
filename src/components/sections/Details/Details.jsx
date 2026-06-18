import cardPhoto from "../../../assets/images/couple/cardphoto.jpeg";
import { COLORS, WEDDING } from "../../../utils";
import { ScrollReveal } from "../../common";
import { VenueMapButton } from "../../common";

function Details() {
  return (
    <section style={{ background: COLORS.cream2, padding: "100px 24px", width: "100vw", position: "relative", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", textAlign: "center" }}>
        
        <ScrollReveal direction="up">
          <p style={{ color: COLORS.lblue, letterSpacing: "0.3em", fontSize: "0.7rem", textTransform: "uppercase", marginBottom: 12, fontFamily: "'Cinzel', serif" }}>
            <span style={{ margin: "0 10px", opacity: 0.5 }}>✧</span>
            The Celebration
            <span style={{ margin: "0 10px", opacity: 0.5 }}>✧</span>
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.7rem, 4vw, 2.5rem)", fontWeight: 400, color: COLORS.navy, marginBottom: 50 }}>
            You are cordially invited
          </h2>
        </ScrollReveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 30 }}>
          {[
            { icon: "📅", label: "Date", value: WEDDING.fullDate, sub: WEDDING.hijriDate },
            { icon: "🏛️", label: WEDDING.event, value: WEDDING.venue, sub: WEDDING.address },
            { icon: "🍽️", label: "Lunch", value: WEDDING.lunchtime },
          ].map((item, i) => (
            <ScrollReveal key={item.label} delay={i * 0.15} direction="up">
              <div className="detail-card" style={{ border: `1px solid ${COLORS.border}`, padding: "40px 24px", background: "rgba(255,255,255,0.5)", textAlign: "center", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", transition: "all 0.4s ease" }}>
                <div style={{ fontSize: "2.2rem", marginBottom: 16, opacity: 0.9 }}>{item.icon}</div>
                <p style={{ color: COLORS.lblue, letterSpacing: "0.14em", fontSize: "0.75rem", textTransform: "uppercase", marginBottom: 12, fontFamily: "'Cinzel', serif" }}>{item.label}</p>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: COLORS.navy, margin: 0 }}>{item.value}</p>
                {item.sub && ( <p style={{ color: COLORS.lblue, fontSize: "0.95rem", marginTop: 10, fontStyle: "italic" }}>{item.sub}</p> )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.3} direction="up">
          <div style={{ marginTop: 70, display: "flex", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 260, height: 340 }} className="img-container">
              <img src={cardPhoto} alt="The couple" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "sepia(15%) brightness(0.95) contrast(1.05)", transition: "all 0.6s ease" }} />
              {[
                { top: -6, left: -6, borderTop: `1.5px solid ${COLORS.navy}`, borderLeft: `1.5px solid ${COLORS.navy}` },
                { top: -6, right: -6, borderTop: `1.5px solid ${COLORS.navy}`, borderRight: `1.5px solid ${COLORS.navy}` },
                { bottom: -6, left: -6, borderBottom: `1.5px solid ${COLORS.navy}`, borderLeft: `1.5px solid ${COLORS.navy}` },
                { bottom: -6, right: -6, borderBottom: `1.5px solid ${COLORS.navy}`, borderRight: `1.5px solid ${COLORS.navy}` },
              ].map((s, i) => (
                <div key={i} className="img-corner" style={{ position: "absolute", width: 30, height: 30, opacity: 0.6, transition: "all 0.4s ease", ...s }} />
              ))}
            </div>
          </div>
        </ScrollReveal>
         <VenueMapButton/>
      </div>
    </section>
  );
}

export default Details