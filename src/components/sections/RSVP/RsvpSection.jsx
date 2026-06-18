import { useState } from "react";
import { ScrollReveal } from "../../common";
import { COLORS } from "../../../utils";


function RsvpSection({ onSubmit, rsvpRef }) {
  const [name, setName] = useState("");
  const [answer, setAnswer] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit() {
    if (!name.trim()) { setError("Please enter your name."); return; }
    if (!answer) { setError("Please select your attendance."); return; }
    onSubmit({ name: name.trim(), answer, timestamp: new Date().toISOString() });
    setSubmitted(true);
    setError("");
  }

  return (
    <section ref={rsvpRef} style={{ background: COLORS.cream, padding: "100px 24px", position: "relative", borderTop: `1px solid ${COLORS.border}`, width: "100vw", left: "50%", right: "50%", marginLeft: "-50vw", marginRight: "-50vw" }}>
      <div style={{ maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
        
        <ScrollReveal direction="up">
          <p style={{ color: COLORS.lblue, letterSpacing: "0.3em", fontSize: "0.7rem", textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Kindly Reply</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 400, color: COLORS.navy, marginBottom: 30 }}>Will you join us?</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.2} direction="up">
          {submitted ? (
            <div style={{ border: `1px solid ${COLORS.border}`, padding: "50px 24px", background: "rgba(255,255,255,0.6)", animation: "fadeUp 0.6s ease" }}>
              <div style={{ fontSize: "2.2rem", marginBottom: 16 }}>{answer === "yes" ? "🤍" : "🌿"}</div>
              <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: COLORS.navy, marginBottom: 12, lineHeight: 1.5 }}>
                {answer === "yes" ? "Jazakallah Khair! We look forward to celebrating with you." : "You will be dearly missed. May Allah bless you."}
              </p>
              <p style={{ color: COLORS.lblue, fontSize: "0.85rem", fontStyle: "italic" }}>— {name}</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 22, textAlign: "left", background: "rgba(255,255,255,0.3)", padding: "30px", border: `1px solid ${COLORS.border}` }}>
              <div>
                <label style={{ display: "block", color: COLORS.blue, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 10, fontFamily: "'Cinzel', serif" }}>Your Full Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" style={{ width: "100%", border: `1px solid ${COLORS.border}`, background: "rgba(255,255,255,0.8)", color: COLORS.navy, padding: "14px 16px", fontSize: "0.95rem", fontFamily: "'EB Garamond', serif", outline: "none", boxSizing: "border-box", transition: "all 0.3s ease" }} />
              </div>

              <div>
                <p style={{ color: COLORS.blue, fontSize: "0.75rem", letterSpacing: "0.16em", textTransform: "uppercase", marginBottom: 12, fontFamily: "'Cinzel', serif" }}>Attendance</p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <button onClick={() => setAnswer("yes")} style={{ padding: "16px 8px", border: `1px solid ${answer === "yes" ? COLORS.navy : COLORS.border}`, background: answer === "yes" ? COLORS.navy : "rgba(255,255,255,0.6)", color: answer === "yes" ? COLORS.cream : COLORS.blue, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Cinzel', serif", transition: "all 0.3s ease", transform: answer === "yes" ? "scale(1.02)" : "scale(1)" }}>✓ &nbsp;Yes, I'll be there</button>
                  <button onClick={() => setAnswer("no")} style={{ padding: "16px 8px", border: `1px solid ${answer === "no" ? "#7a2d2d" : COLORS.border}`, background: answer === "no" ? "#7a2d2d" : "rgba(255,255,255,0.6)", color: answer === "no" ? COLORS.cream : COLORS.blue, fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Cinzel', serif", transition: "all 0.3s ease", transform: answer === "no" ? "scale(1.02)" : "scale(1)" }}>✗ &nbsp;Can't make it</button>
                </div>
              </div>

              {error && ( <p style={{ color: "#7a2d2d", fontSize: "0.85rem", margin: 0, animation: "fadeUp 0.3s ease" }}>{error}</p> )}

              <button className="rsvp-submit-btn" onClick={handleSubmit} style={{ background: COLORS.navy, color: COLORS.cream, border: "none", padding: "16px", fontSize: "0.8rem", letterSpacing: "0.22em", textTransform: "uppercase", cursor: "pointer", fontFamily: "'Cinzel', serif", marginTop: 8, transition: "all 0.3s ease" }}>let us know of your presence</button>
            </div>
          )}
        </ScrollReveal>
      </div>
    </section>
  );
}

export default RsvpSection