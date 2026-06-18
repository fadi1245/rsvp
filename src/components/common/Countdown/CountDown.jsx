import { useEffect, useState } from "react";
import { COLORS } from "../../../utils";
import ScrollReveal from "../ScrollReveal/ScrollReveal";

export function Countdown() {
  const calculateTimeLeft = () => {
    const difference = +new Date("2026-07-11T00:00:00") - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        mins: Math.floor((difference / 1000 / 60) % 60),
        secs: Math.floor((difference / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setTimeout(() => { setTimeLeft(calculateTimeLeft()); }, 1000);
    return () => clearTimeout(timer);
  });

  const parts = [
    { label: "Days", val: timeLeft.days || "00" },
    { label: "Hours", val: timeLeft.hours || "00" },
    { label: "Minutes", val: timeLeft.mins || "00" },
    { label: "Seconds", val: timeLeft.secs || "00" },
  ];

  return (
    <ScrollReveal direction="up">
      {/* 
        NEW SOLID MASK WRAPPER: 
        Spans 100% width with your exact page background color (COLORS.cream2 / #ede7d5).
        This cuts off the vertical lines completely so they don't bleed through.
      */}
      <div style={{ width: "100%", background: "#ede7d5", padding: "50px 0 70px", position: "relative", zIndex: 2 }}>
        
        <div style={{ margin: "0 auto", maxWidth: 660, padding: "0 24px", boxSizing: "border-box" }}>
          
          {/* Main Card Container */}
          <div style={{ 
            background: "rgba(255, 255, 255, 0.55)", // Slightly higher opacity to look crisp over the solid mask
            border: `1px solid ${COLORS.border}`, 
            padding: "40px 20px 35px", 
            position: "relative",
            boxShadow: "0 10px 35px rgba(45, 74, 122, 0.04)",
            backdropFilter: "blur(6px)",
            borderRadius: "2px"
          }}>
            
            {/* Elegant Fine-Line Corner Notches */}
            {[
              { top: 10, left: 10, borderTop: `1px solid ${COLORS.navy}`, borderLeft: `1px solid ${COLORS.navy}` },
              { top: 10, right: 10, borderTop: `1px solid ${COLORS.navy}`, borderRight: `1px solid ${COLORS.navy}` },
              { bottom: 10, left: 10, borderBottom: `1px solid ${COLORS.navy}`, borderLeft: `1px solid ${COLORS.navy}` },
              { bottom: 10, right: 10, borderBottom: `1px solid ${COLORS.navy}`, borderRight: `1px solid ${COLORS.navy}` },
            ].map((styleProps, index) => (
              <div key={index} style={{ position: "absolute", width: 14, height: 14, opacity: 0.35, ...styleProps }} />
            ))}

            {/* Minimalist Intro Header */}
            <p style={{ 
              fontFamily: "'Cinzel', serif", 
              fontSize: "0.65rem", 
              color: COLORS.lblue, 
              letterSpacing: "0.28em", 
              textTransform: "uppercase", 
              marginBottom: 28, 
              textAlign: "center",
              opacity: 0.85
            }}>
              The Countdown Begun
            </p>

            {/* Balanced Time Display Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
              {parts.map((p, i) => (
                <div 
                  key={i} 
                  style={{ 
                    textAlign: "center", 
                    position: "relative",
                    borderRight: i < 3 ? `1px solid rgba(45, 74, 122, 0.12)` : "none" 
                  }}
                >
                  <p style={{ 
                    fontFamily: "'Playfair Display', Georgia, serif", 
                    fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)", 
                    fontWeight: 400, 
                    color: COLORS.navy, 
                    margin: 0,
                    lineHeight: 1
                  }}>
                    {String(p.val).padStart(2, '0')}
                  </p>
                  <p style={{ 
                    color: COLORS.lblue, 
                    fontSize: "0.62rem", 
                    letterSpacing: "0.18em", 
                    textTransform: "uppercase", 
                    marginTop: 8, 
                    fontFamily: "'Cinzel', serif" 
                  }}>
                    {p.label}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

export default Countdown